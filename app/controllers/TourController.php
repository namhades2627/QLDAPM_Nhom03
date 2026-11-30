<?php

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../models/tour.php';
require_once __DIR__ . '/../models/thoi_tiet.php';
require_once __DIR__ . '/../models/danh_gia.php';
require_once __DIR__ . '/../models/don_dat.php';

/** Nhận tham số URL, gọi Model và truyền dữ liệu vào View. */
class TourController
{
    private TourModel $model;
    private ?DanhGiaModel $danhGiaModel = null;

    public function __construct()
    {
        $this->model = new TourModel(getDatabaseConnection());
    }

    private function getDanhGiaModel(): DanhGiaModel
    {
        if ($this->danhGiaModel === null) {
            $this->danhGiaModel = new DanhGiaModel(getDatabaseConnection());
        }
        return $this->danhGiaModel;
    }

    private function isAjaxRequest(): bool
    {
        return (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest')
            || (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false)
            || (isset($_POST['ajax']) && $_POST['ajax'] === '1');
    }

    private function queryString(string $name): string
    {
        return is_string($_GET[$name] ?? null) ? trim($_GET[$name]) : '';
    }

    private function queryInteger(string $name, int $default, int $minimum, int $maximum): int
    {
        $value = filter_var($this->queryString($name), FILTER_VALIDATE_INT);
        return $value !== false && $value >= $minimum && $value <= $maximum ? $value : $default;
    }

    /** Ảnh chưa được bổ sung sẽ dùng placeholder, không hiện ảnh lỗi. */
    private function prepareImage(array $tour): array
    {
        $publicRoot = realpath(__DIR__ . '/../../public');
        $image = $tour['image'] ?? '';
        $file = $image !== '' ? realpath($publicRoot . '/' . $image) : false;
        $assetsRoot = realpath($publicRoot . '/assets/images') . DIRECTORY_SEPARATOR;
        if ($file === false || !is_file($file) || !str_starts_with($file, $assetsRoot)) {
            $tour['image'] = 'assets/images/placeholder.svg';
        }
        return $tour;
    }

    public function index(): void
    {
        // Xử lý yêu cầu Live Autocomplete khi gõ phím
        if ($this->queryString('action') === 'autocomplete') {
            if (!headers_sent()) {
                header('Content-Type: application/json; charset=utf-8');
            }
            $query = mb_substr(trim($this->queryString('q')), 0, 100, 'UTF-8');
            if ($query === '') {
                echo json_encode(['success' => true, 'destinations' => [], 'tours' => []], JSON_UNESCAPED_UNICODE);
                return;
            }

            $normQuery = TourModel::normalizeSearch($query);
            $compactQuery = str_replace([' ', '-', '.'], '', $normQuery);
            $allTours = array_map([$this, 'prepareImage'], array_merge(
                $this->model->getPublishedTours('domestic'),
                $this->model->getPublishedTours('international')
            ));

            // Tìm tối đa 4 tour gợi ý phù hợp nhất (theo tên tour, điểm đến)
            $scoredTours = [];
            foreach ($allTours as $t) {
                $score = 0;
                $tName = $t['name'];
                $normTName = TourModel::normalizeSearch($tName);
                $compactTName = str_replace([' ', '-', '.'], '', $normTName);
                $tDest = $t['destination'];
                $normTDest = TourModel::normalizeSearch($tDest);
                $compactTDest = str_replace([' ', '-', '.'], '', $normTDest);

                if (mb_stripos($tName, $query) !== false) {
                    $score += 100;
                } elseif (mb_stripos($normTName, $normQuery) !== false || ($compactQuery !== '' && str_contains($compactTName, $compactQuery))) {
                    $score += 80;
                }
                if (mb_stripos($tDest, $query) !== false) {
                    $score += 50;
                } elseif (mb_stripos($normTDest, $normQuery) !== false || ($compactQuery !== '' && str_contains($compactTDest, $compactQuery))) {
                    $score += 40;
                }

                if ($score > 0) {
                    // Ưu tiên tour có số lượt đặt cao hơn khi điểm khớp tương đương
                    $score += min(50, (int) ($t['booked_count'] ?? 0));
                    $scoredTours[] = ['tour' => $t, 'score' => $score];
                }
            }
            usort($scoredTours, static fn($a, $b) => $b['score'] <=> $a['score']);
            $matchedTours = [];
            foreach (array_slice($scoredTours, 0, 4) as $item) {
                $t = $item['tour'];
                $matchedTours[] = [
                    'id' => $t['id'],
                    'type' => $t['type'],
                    'name' => $t['name'],
                    'destination' => $t['destination'],
                    'duration' => $t['duration'],
                    'price' => $t['price'],
                    'price_format' => $t['price'] !== null ? number_format($t['price'], 0, ',', '.') . ' ₫' : 'Đang cập nhật',
                    'image' => $t['image'],
                    'booked_count' => (int) ($t['booked_count'] ?? 0),
                ];
            }

            echo json_encode([
                'success' => true,
                'destinations' => [],
                'tours' => $matchedTours,
            ], JSON_UNESCAPED_UNICODE);
            return;
        }

        $page = 'tours';
        $requestedType = $this->queryString('type');
        $keyword = mb_substr($this->queryString('q'), 0, 255, 'UTF-8');
        $rawQuery = mb_substr($this->queryString('raw_q'), 0, 255, 'UTF-8');
        $displayQuery = $rawQuery !== '' ? $rawQuery : $keyword;
        $tourType = in_array($requestedType, ['domestic', 'international', 'all'], true) ? $requestedType : 'all';
        $typeTitle = $tourType === 'all'
            ? ($displayQuery !== '' ? 'Kết quả tìm tour' : 'Tất cả tour du lịch')
            : ($tourType === 'domestic' ? 'Tour trong nước' : 'Tour quốc tế');
        $domesticRegions = $this->model->getRegions('domestic');
        $internationalRegions = $this->model->getRegions('international');
        $regionNames = $tourType === 'all' ? array_merge($domesticRegions, $internationalRegions)
            : ($tourType === 'domestic' ? $domesticRegions : $internationalRegions);
        $requestedRegion = $this->queryString('region');
        $tourRegion = isset($regionNames[$requestedRegion]) ? $requestedRegion : '';
        $catalogNeeds = $this->model->getNeeds();
        $tours = $tourType === 'all'
            ? array_merge($this->model->getPublishedTours('domestic'), $this->model->getPublishedTours('international'))
            : $this->model->getPublishedTours($tourType);
        $adults = $this->queryInteger('adults', 1, 1, 99);
        $children = $this->queryInteger('children', 0, 0, 99);
        $tours = array_map([$this, 'prepareImage'], $this->model->addGroupEstimates($tours, $adults, $children));
        $destinationRegions = array_merge($domesticRegions, $internationalRegions);
        $destinationRegionTypes = array_merge(
            array_fill_keys(array_keys($domesticRegions), 'domestic'),
            array_fill_keys(array_keys($internationalRegions), 'international')
        );
        if (isset($destinationRegions['americas-oceania'])) {
            $destinationRegions['americas-oceania'] = 'Châu Mỹ – Úc';
        }
        $origins = [];
        $destinationOptions = [];
        foreach ($tours as $tour) {
            foreach ($tour['origins'] as $origin) {
                $origins[$origin] = $origin;
            }
            $destId = (int) ($tour['destination_id'] ?? 0);
            if ($destId > 0 && !isset($destinationOptions[$destId])) {
                $destinationOptions[$destId] = [
                    'id' => $destId,
                    'name' => $tour['destination'],
                    'region' => $tour['region'],
                ];
            }
        }
        uasort($destinationOptions, static fn($a, $b) => strcmp(TourModel::normalizeSearch($a['name']), TourModel::normalizeSearch($b['name'])));
        $date = $this->queryString('date');
        $parsedDate = preg_match('/^\d{4}-\d{2}-\d{2}$/D', $date)
            ? DateTimeImmutable::createFromFormat('!Y-m-d', $date) : false;
        if (!$parsedDate || $parsedDate->format('Y-m-d') !== $date) $date = '';
        $requestedNeeds = $_GET['needs'] ?? [];
        $needs = [];
        if (is_array($requestedNeeds)) {
            foreach ($requestedNeeds as $need) {
                if (is_string($need) && isset($catalogNeeds[$need])) $needs[$need] = $need;
            }
        }
        $origin = $this->queryString('origin');
        $price = $this->queryString('price');
        $month = $this->queryInteger('month', 0, 1, 12);
        $season = $this->queryString('season');
        if (!in_array($season, ['xuan', 'ha', 'thu', 'dong'], true)) {
            $season = '';
        }
        $hasGroupSearch = isset($_GET['adults']) || isset($_GET['children']) || $this->queryInteger('budget', 0, 0, 1000000000000) > 0;
        $requestedSort = $this->queryString('sort');
        $validSorts = ['default', 'booked', 'featured', 'seasonal', 'promo', 'price-asc', 'price-desc', 'duration'];
        $sort = in_array($requestedSort, $validSorts, true) ? $requestedSort : 'default';

        $currentMonth = (int) date('n');
        $currentSeason = in_array($currentMonth, [9, 10, 11], true) ? 'thu'
            : (in_array($currentMonth, [12, 1, 2], true) ? 'dong'
            : (in_array($currentMonth, [3, 4], true) ? 'xuan' : 'ha'));

        if ($sort === 'featured' || $sort === 'booked') {
            usort($tours, static function ($a, $b) {
                $diff = (int) ($b['booked_count'] ?? 0) <=> (int) ($a['booked_count'] ?? 0);
                if ($diff !== 0) return $diff;
                $diffFeatured = (int) ($b['featured'] ?? 0) <=> (int) ($a['featured'] ?? 0);
                return $diffFeatured !== 0 ? $diffFeatured : strcmp($a['id'], $b['id']);
            });
        } elseif ($sort === 'seasonal') {
            usort($tours, static function ($a, $b) use ($currentSeason) {
                $aMatch = ($a['season'] ?? '') === $currentSeason ? 2 : (!empty($a['season']) && $a['season'] !== 'tat_ca' ? 1 : 0);
                $bMatch = ($b['season'] ?? '') === $currentSeason ? 2 : (!empty($b['season']) && $b['season'] !== 'tat_ca' ? 1 : 0);
                $diff = $bMatch <=> $aMatch;
                if ($diff !== 0) return $diff;
                $diffBooked = (int) ($b['booked_count'] ?? 0) <=> (int) ($a['booked_count'] ?? 0);
                return $diffBooked !== 0 ? $diffBooked : strcmp($a['id'], $b['id']);
            });
        } elseif ($sort === 'promo') {
            usort($tours, static function ($a, $b) {
                $diff = (int) ($b['discount_percent'] ?? 0) <=> (int) ($a['discount_percent'] ?? 0);
                if ($diff !== 0) return $diff;
                $diffBooked = (int) ($b['booked_count'] ?? 0) <=> (int) ($a['booked_count'] ?? 0);
                return $diffBooked !== 0 ? $diffBooked : strcmp($a['id'], $b['id']);
            });
        } elseif ($sort === 'price-asc') {
            usort($tours, static function ($a, $b) {
                $priceA = $a['price'] ?? PHP_INT_MAX;
                $priceB = $b['price'] ?? PHP_INT_MAX;
                return $priceA <=> $priceB;
            });
        } elseif ($sort === 'price-desc') {
            usort($tours, static function ($a, $b) {
                $priceA = $a['price'] ?? -1;
                $priceB = $b['price'] ?? -1;
                return $priceB <=> $priceA;
            });
        } elseif ($sort === 'duration') {
            usort($tours, static function ($a, $b) {
                return ((int) ($a['days'] ?? 0)) <=> ((int) ($b['days'] ?? 0));
            });
        }

        $filters = [
            'q' => $keyword, 'region' => $tourRegion,
            'destination' => $this->queryInteger('destination', 0, 0, PHP_INT_MAX),
            'days' => $this->queryInteger('days', 0, 0, 30),
            'date' => $date, 'origin' => isset($origins[$origin]) ? $origin : '',
            'price' => in_array($price, ['0-5000000', '5000000-10000000', '10000000-20000000', '20000000-50000000', '50000000-'], true) ? $price : '',
            'needs' => array_values($needs), 'adults' => $adults, 'children' => $children,
            'group_search' => $hasGroupSearch,
            'budget' => $this->queryInteger('budget', 0, 0, 1000000000000),
            'month' => $month,
            'season' => $season,
        ];
        $matchedTours = $this->model->filterTours($tours, $filters);
        if ($sort === 'promo') {
            $matchedTours = array_values(array_filter($matchedTours, static fn($t) => !empty($t['discount_percent']) && (int) $t['discount_percent'] > 0));
        } elseif ($sort === 'seasonal') {
            $seasonMatched = array_values(array_filter($matchedTours, static fn($t) => ($t['season'] ?? '') === $currentSeason));
            $matchedTours = !empty($seasonMatched)
                ? $seasonMatched
                : array_values(array_filter($matchedTours, static fn($t) => !empty($t['season']) && $t['season'] !== 'tat_ca'));
        }
        $searchSummary = [];
        if ($filters['destination'] > 0) {
            foreach ($tours as $tour) {
                if ((int) $tour['destination_id'] === $filters['destination']) {
                    $searchSummary[] = $tour['destination'];
                    break;
                }
            }
        } elseif ($tourRegion !== '' && isset($regionNames[$tourRegion])) {
            $searchSummary[] = $regionNames[$tourRegion];
        }
        if ($filters['origin'] !== '') {
            $searchSummary[] = 'Từ ' . $filters['origin'];
        }
        if ($filters['days'] > 0) {
            $searchSummary[] = $filters['days'] . ' ngày';
        }
        if ($filters['budget'] > 0) {
            $b = (int) $filters['budget'];
            if ($b >= 1000000) {
                $mil = $b / 1000000;
                $formatted = (floor($mil) == $mil ? (int) $mil : rtrim(rtrim(number_format($mil, 1, ',', '.'), '0'), ',')) . ' triệu';
            } elseif ($b >= 1000) {
                $formatted = number_format($b, 0, ',', '.') . ' ₫';
            } else {
                $formatted = $b . ' ₫';
            }
            $searchSummary[] = 'Dưới ' . $formatted;
        } elseif ($filters['price'] !== '') {
            $priceLabels = [
                '0-5000000' => 'Dưới 5 triệu',
                '5000000-10000000' => '5 – dưới 10 triệu',
                '10000000-20000000' => '10 – dưới 20 triệu',
                '20000000-50000000' => '20 – dưới 50 triệu',
                '50000000-' => 'Từ 50 triệu',
            ];
            if (isset($priceLabels[$filters['price']])) {
                $searchSummary[] = $priceLabels[$filters['price']];
            }
        }
        if ($filters['adults'] > 1 || $filters['children'] > 0) {
            $guestParts = [];
            if ($filters['adults'] > 0) $guestParts[] = $filters['adults'] . ' người lớn';
            if ($filters['children'] > 0) $guestParts[] = $filters['children'] . ' trẻ em';
            $searchSummary[] = implode(', ', $guestParts);
        }
        if ($filters['month'] > 0) {
            $searchSummary[] = 'Khởi hành: Tháng ' . $filters['month'];
        }
        if ($filters['season'] !== '') {
            $seasonLabels = ['xuan' => 'Mùa Xuân', 'ha' => 'Mùa Hè', 'thu' => 'Mùa Thu', 'dong' => 'Mùa Đông'];
            if (isset($seasonLabels[$filters['season']])) {
                $searchSummary[] = $seasonLabels[$filters['season']];
            }
        }
        foreach ($filters['needs'] as $need) {
            if (isset($catalogNeeds[$need])) $searchSummary[] = $catalogNeeds[$need];
        }
        $unrecognizedWord = $keyword;
        $highlightedQuery = '';
        if ($unrecognizedWord !== '' && $displayQuery !== '') {
            $escapedWord = preg_quote($unrecognizedWord, '/');
            $safeDisplay = htmlspecialchars($displayQuery, ENT_QUOTES, 'UTF-8');
            $highlightedQuery = preg_replace(
                '/(' . $escapedWord . ')/ui',
                '<span class="unrecognized-word" title="Từ chưa nhận diện được">$1</span>',
                $safeDisplay
            );
        }
        // Xử lý cơ chế gợi ý nới lỏng khi 0 kết quả (Fallback Recommendations)
        $fallbackDiagnostic = null;
        if (empty($matchedTours)) {
            $reason = 'general';
            $message = 'Chưa có tour phù hợp chính xác mọi tiêu chí đã chọn, OnTrip gợi ý cho bạn 3 tour nổi bật được nhiều khách yêu thích nhất:';
            $candidateTours = $tours;
            if ($filters['destination'] > 0) {
                $sameDestTours = array_filter($tours, static fn($t) => (int) $t['destination_id'] === $filters['destination']);
                if (!empty($sameDestTours)) $candidateTours = array_values($sameDestTours);
            } elseif ($tourRegion !== '') {
                $sameRegionTours = array_filter($tours, static fn($t) => $t['region'] === $tourRegion);
                if (!empty($sameRegionTours)) $candidateTours = array_values($sameRegionTours);
            }

            if ($filters['budget'] > 0) {
                $reason = 'budget';
                $validPrices = array_filter(array_column($candidateTours, 'price'), static fn($p) => $p !== null && $p > 0);
                $minPrice = !empty($validPrices) ? min($validPrices) : 0;
                $formattedBudget = number_format($filters['budget'], 0, ',', '.') . ' ₫';
                $formattedMin = $minPrice > 0 ? number_format($minPrice, 0, ',', '.') . ' ₫' : 'mức giá tốt nhất';
                $message = "Không có tour dưới {$formattedBudget}, nhưng OnTrip gợi ý cho bạn 3 tour tương tự chỉ từ {$formattedMin}:";
                usort($candidateTours, static fn($a, $b) => ($a['price'] ?? PHP_INT_MAX) <=> ($b['price'] ?? PHP_INT_MAX));
                $fallbackTours = array_slice($candidateTours, 0, 3);
            } elseif ($filters['date'] !== '') {
                $reason = 'date';
                $formattedDate = date('d/m/Y', strtotime($filters['date']));
                $message = "Chưa có lịch khởi hành vào ngày {$formattedDate}, OnTrip gợi ý cho bạn các tour có lịch khởi hành gần nhất:";
                usort($candidateTours, static fn($a, $b) => ((int) ($b['booked_count'] ?? 0)) <=> ((int) ($a['booked_count'] ?? 0)));
                $fallbackTours = array_slice($candidateTours, 0, 3);
            } elseif ($filters['days'] > 0) {
                $reason = 'days';
                $message = "Chưa có tour đúng {$filters['days']} ngày, OnTrip gợi ý cho bạn 3 tour có thời lượng tương tự:";
                usort($candidateTours, static function ($a, $b) use ($filters) {
                    $diffA = abs((int) ($a['days'] ?? 0) - $filters['days']);
                    $diffB = abs((int) ($b['days'] ?? 0) - $filters['days']);
                    return $diffA <=> $diffB;
                });
                $fallbackTours = array_slice($candidateTours, 0, 3);
            } else {
                usort($candidateTours, static fn($a, $b) => ((int) ($b['booked_count'] ?? 0)) <=> ((int) ($a['booked_count'] ?? 0)));
                $fallbackTours = array_slice($candidateTours, 0, 3);
            }

            $fallbackDiagnostic = [
                'reason' => $reason,
                'message' => $message,
                'tours' => $fallbackTours,
            ];
        }

        require __DIR__ . '/../views/tour/index.php';
    }

    public function detail(): void
    {
        $page = 'tour-detail';
        $rawType = $this->queryString('type');
        $code = $this->queryString('id');
        
        // Tìm tour: nếu có type thì tìm theo type, nếu không tìm cả 2 loại để không bị 404
        $tour = null;
        $tourType = $rawType === 'international' ? 'international' : 'domestic';
        if ($rawType !== '') {
            $tour = $this->model->findPublishedTour($tourType, $code);
        } else {
            $tour = $this->model->findPublishedTour('domestic', $code);
            if ($tour === null) {
                $tour = $this->model->findPublishedTour('international', $code);
                if ($tour !== null) $tourType = 'international';
            }
        }
        $typeTitle = $tourType === 'domestic' ? 'Tour trong nước' : 'Tour quốc tế';
        $tourRegion = '';
        $notFound = $tour === null;
        $relatedTours = [];
        $selectedSchedule = null;
        $itineraryWeather = [];

        if ($notFound) {
            http_response_code(404);
        } else {
            $tour = $this->prepareImage($tour);

            // Xử lý gửi hoặc xóa đánh giá của khách hàng
            $action = $_POST['action'] ?? $this->queryString('action');
            if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
                if ($action === 'submit_review') {
                    $account = $_SESSION['tai_khoan'] ?? null;
                    if (!$account) {
                        if ($this->isAjaxRequest()) {
                            header('Content-Type: application/json; charset=utf-8');
                            echo json_encode(['success' => false, 'message' => 'Vui lòng đăng nhập để gửi đánh giá.']);
                            return;
                        }
                        $_SESSION['review_flash'] = ['type' => 'error', 'message' => 'Vui lòng đăng nhập để gửi đánh giá.'];
                        header('Location: index.php?page=login&redirect=' . urlencode('index.php?page=tour-detail&id=' . $tour['id'] . '#danh-gia'), true, 303);
                        return;
                    }

                    $csrf = $_POST['csrf_token'] ?? '';
                    if (!isset($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $csrf)) {
                        if ($this->isAjaxRequest()) {
                            header('Content-Type: application/json; charset=utf-8');
                            echo json_encode(['success' => false, 'message' => 'Phiên làm việc hết hạn hoặc token bảo mật không khớp.']);
                            return;
                        }
                        $_SESSION['review_flash'] = ['type' => 'error', 'message' => 'Phiên làm việc hết hạn. Vui lòng thử lại.'];
                        header('Location: index.php?page=tour-detail&id=' . urlencode($tour['id']) . '#danh-gia', true, 303);
                        return;
                    }

                    $stars = filter_var($_POST['so_sao'] ?? 5, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 5]]) ?: 5;
                    $title = is_string($_POST['tieu_de'] ?? null) ? trim($_POST['tieu_de']) : '';
                    $content = is_string($_POST['noi_dung'] ?? null) ? trim($_POST['noi_dung']) : '';
                    $orderId = $this->getDanhGiaModel()->getUserOrderIdForTour((int) $tour['id_tour'], (int) $account['id_tai_khoan']);

                    $result = $this->getDanhGiaModel()->saveReview(
                        (int) $tour['id_tour'],
                        (int) $account['id_tai_khoan'],
                        $stars,
                        $content,
                        $title,
                        $orderId
                    );

                    if ($this->isAjaxRequest()) {
                        header('Content-Type: application/json; charset=utf-8');
                        echo json_encode($result, JSON_UNESCAPED_UNICODE);
                        return;
                    }

                    $_SESSION['review_flash'] = [
                        'type' => $result['success'] ? 'success' : 'error',
                        'message' => $result['message']
                    ];
                    header('Location: index.php?page=tour-detail&id=' . urlencode($tour['id']) . '#danh-gia', true, 303);
                    return;
                }

                if ($action === 'delete_review') {
                    $account = $_SESSION['tai_khoan'] ?? null;
                    $reviewId = filter_var($_POST['id_danh_gia'] ?? 0, FILTER_VALIDATE_INT);
                    $csrf = $_POST['csrf_token'] ?? '';

                    if (!$account || !$reviewId || !isset($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $csrf)) {
                        if ($this->isAjaxRequest()) {
                            header('Content-Type: application/json; charset=utf-8');
                            echo json_encode(['success' => false, 'message' => 'Yêu cầu xóa đánh giá không hợp lệ.']);
                            return;
                        }
                        $_SESSION['review_flash'] = ['type' => 'error', 'message' => 'Không thể xóa đánh giá này.'];
                        header('Location: index.php?page=tour-detail&id=' . urlencode($tour['id']) . '#danh-gia', true, 303);
                        return;
                    }

                    $isAdmin = ($account['vai_tro'] ?? '') === 'admin';
                    $success = $this->getDanhGiaModel()->deleteReview((int) $reviewId, (int) $account['id_tai_khoan'], $isAdmin);

                    if ($this->isAjaxRequest()) {
                        header('Content-Type: application/json; charset=utf-8');
                        echo json_encode(['success' => $success, 'message' => $success ? 'Đã xóa đánh giá của bạn.' : 'Không thể xóa đánh giá.'], JSON_UNESCAPED_UNICODE);
                        return;
                    }

                    $_SESSION['review_flash'] = [
                        'type' => $success ? 'success' : 'error',
                        'message' => $success ? 'Đã xóa đánh giá của bạn.' : 'Không thể xóa đánh giá.'
                    ];
                    header('Location: index.php?page=tour-detail&id=' . urlencode($tour['id']) . '#danh-gia', true, 303);
                    return;
                }
            }

            // Tìm lịch khởi hành được chọn: nếu truyền ?date= thì tìm, ngược lại ưu tiên lịch còn chỗ
            $requestedDate = $this->queryString('date');
            if ($requestedDate !== '' && !empty($tour['schedules'])) {
                foreach ($tour['schedules'] as $schedule) {
                    if ($schedule['date'] === $requestedDate) {
                        $selectedSchedule = $schedule;
                        break;
                    }
                }
            }
            if ($selectedSchedule === null && !empty($tour['schedules'])) {
                foreach ($tour['schedules'] as $schedule) {
                    if ((int) ($schedule['seats_left'] ?? 0) > 0) {
                        $selectedSchedule = $schedule;
                        break;
                    }
                }
                if ($selectedSchedule === null) {
                    $selectedSchedule = $tour['schedules'][0] ?? null;
                }
            }

            // Tích hợp ThoiTietModel: Dự báo thời tiết chi tiết theo từng ngày theo ngày bắt đầu đã chọn
            $startDate = $selectedSchedule ? $selectedSchedule['date'] : ($requestedDate ?: date('Y-m-d'));
            if (!empty($tour['itinerary'])) {
                $itineraryWeather = ThoiTietModel::getItineraryWeather(
                    $tour['itinerary'],
                    $startDate,
                    $tour['destination'] ?? ''
                );
            }

            $generalAdvice = ThoiTietModel::getGeneralPreparationAdvice($itineraryWeather, $tour);

            // Hỗ trợ API AJAX khi khách bấm chọn lịch khởi hành khác trên giao diện
            if ($this->queryString('action') === 'weather') {
                header('Content-Type: application/json; charset=utf-8');
                echo json_encode([
                    'success' => true,
                    'tour_id' => $tour['id'],
                    'departure_date' => $startDate,
                    'departure_formatted' => ThoiTietModel::formatVietnameseDate($startDate),
                    'origin' => $selectedSchedule['origin'] ?? '',
                    'weather' => $itineraryWeather,
                    'general_advice' => $generalAdvice
                ], JSON_UNESCAPED_UNICODE);
                return;
            }

            // Dữ liệu đánh giá tour
            $currentUserId = isset($_SESSION['tai_khoan']['id_tai_khoan']) ? (int) $_SESSION['tai_khoan']['id_tai_khoan'] : null;
            $reviewStats = $this->getDanhGiaModel()->getTourRatingStats((int) $tour['id_tour']);
            $reviews = $this->getDanhGiaModel()->getTourReviews((int) $tour['id_tour']);
            $userReview = $currentUserId ? $this->getDanhGiaModel()->getUserReview((int) $tour['id_tour'], $currentUserId) : null;
            $hasBooked = $currentUserId ? $this->getDanhGiaModel()->hasUserBookedTour((int) $tour['id_tour'], $currentUserId) : false;
            $csrfToken = $_SESSION['csrf_token'] ?? '';
            $reviewFlash = $_SESSION['review_flash'] ?? null;
            unset($_SESSION['review_flash']);

            $relatedTours = array_values(array_filter(
                $this->model->getPublishedTours($tourType),
                static fn($item) => $item['id'] !== $tour['id']
            ));
            usort($relatedTours, static fn($a, $b) =>
                (int) ($b['region'] === $tour['region']) <=> (int) ($a['region'] === $tour['region'])
            );
            $relatedTours = array_map($this->prepareImage(...), array_slice($relatedTours, 0, 6));
        }
        require __DIR__ . '/../views/tour/detail.php';
    }

    /** Tra cứu và xếp hạng đề xuất tour thông minh theo đa tiêu chí. */
    public function smartSearch(): void
    {
        $page = 'smart-search';
        $tourType = $this->queryString('type');
        if (!in_array($tourType, ['all', 'domestic', 'international'], true)) {
            $tourType = 'all';
        }

        $catalogNeeds = $this->model->getNeeds();
        $destinations = $this->model->getSmartSearchDestinations();

        $rawDate = $this->queryString('date');
        $selectedDate = '';
        if ($rawDate !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $rawDate)) {
            $parsedDate = DateTimeImmutable::createFromFormat('Y-m-d', $rawDate);
            if ($parsedDate !== false && $parsedDate->format('Y-m-d') === $rawDate) {
                $selectedDate = $rawDate;
            }
        }

        $rawNeeds = is_array($_GET['needs'] ?? null) ? $_GET['needs'] : [];
        $validNeedCodes = array_keys($catalogNeeds);
        $selectedNeeds = [];
        foreach ($rawNeeds as $needCode) {
            if (is_string($needCode) && in_array($needCode, $validNeedCodes, true) && !in_array($needCode, $selectedNeeds, true)) {
                $selectedNeeds[] = $needCode;
            }
        }

        $rawBudget = filter_var($this->queryString('budget'), FILTER_VALIDATE_INT);
        $criteria = [
            'destination_id' => $this->queryInteger('destination', 0, 0, 999999),
            'date' => $selectedDate,
            'adults' => $this->queryInteger('adults', 2, 1, 99),
            'children' => $this->queryInteger('children', 0, 0, 99),
            'budget' => ($rawBudget !== false && $rawBudget > 0) ? min((int) $rawBudget, 10000000000) : 0,
            'needs' => $selectedNeeds,
            'type' => $tourType,
        ];

        $regionNames = $this->model->getRegions('domestic') + $this->model->getRegions('international');
        $rawTours = $tourType === 'all'
            ? array_merge($this->model->getPublishedTours('domestic'), $this->model->getPublishedTours('international'))
            : $this->model->getPublishedTours($tourType);

        $totalGuests = $criteria['adults'] + $criteria['children'];
        $selectedDateTs = $selectedDate !== '' ? strtotime($selectedDate) : null;
        $candidates = [];

        foreach ($rawTours as $tour) {
            if ($criteria['destination_id'] > 0 && (int) $tour['destination_id'] !== $criteria['destination_id']) {
                continue;
            }

            $tour = $this->prepareImage($tour);
            $tour['region_name'] = $regionNames[$tour['region']] ?? ($tour['type'] === 'domestic' ? 'Trong nước' : 'Quốc tế');

            $openSchedules = array_values(array_filter(
                $tour['schedules'] ?? [],
                static fn(array $schedule): bool => (int) ($schedule['seats_left'] ?? 0) >= $totalGuests
            ));
            if ($openSchedules === []) {
                continue;
            }

            $picked = $this->pickSmartSchedule($openSchedules, $criteria, $selectedDateTs);
            if ($picked === null) {
                continue;
            }

            $schedule = $picked['schedule'];
            $costData = $picked['cost'];
            $isExactDate = $selectedDate !== '' && $schedule['date'] === $selectedDate;
            $dayDiff = $selectedDateTs !== null ? (int) round((strtotime($schedule['date']) - $selectedDateTs) / 86400) : 0;

            $seasonInfo = $this->evaluateSmartSeason((string) ($tour['season'] ?? 'tat_ca'), $schedule['date']);
            $flexibleSavings = $this->detectFlexibleSavings($openSchedules, $schedule, $costData, $criteria);
            $matchedNeedCodes = array_values(array_intersect($selectedNeeds, $tour['needs'] ?? []));

            $baseScore = $this->scoreSmartCandidate(
                $tour,
                $schedule,
                $costData,
                $seasonInfo,
                $matchedNeedCodes,
                $criteria,
                $dayDiff,
                $flexibleSavings !== null
            );

            $candidates[] = [
                'tour' => $tour,
                'selected_schedule' => [
                    'id' => (int) $schedule['id'],
                    'date' => $schedule['date'],
                    'date_formatted' => ThoiTietModel::formatVietnameseDate($schedule['date']),
                    'is_exact_date' => $isExactDate,
                    'day_diff' => $dayDiff,
                    'origin' => $schedule['origin'],
                    'capacity' => (int) $schedule['seats_left'],
                    'adult_price' => (int) $schedule['adult_price'],
                    'child_price' => (int) $schedule['child_price'],
                ],
                'cost' => [
                    'total_guests' => $costData['so_khach'],
                    'children' => $costData['so_tre_em'],
                    'adult_price' => (int) $schedule['adult_price'],
                    'child_price' => (int) $schedule['child_price'],
                    'discount_percent' => $costData['muc_giam'],
                    'original_total' => $costData['tong_goc'],
                    'final_total' => $costData['tong_thanh_toan'],
                ],
                'season' => $seasonInfo,
                'matched_needs' => $matchedNeedCodes,
                'flexible_savings' => $flexibleSavings,
                'score' => $baseScore,
                'booked_count' => (int) ($tour['booked_count'] ?? 0),
                'featured' => (int) ($tour['featured'] ?? 0),
            ];
        }

        usort($candidates, static function (array $a, array $b): int {
            return [$b['score'], (int) $b['selected_schedule']['is_exact_date'], $b['booked_count'], $b['featured']]
                <=> [$a['score'], (int) $a['selected_schedule']['is_exact_date'], $a['booked_count'], $a['featured']];
        });

        // Giới hạn tra cứu thời tiết ở nhóm ứng viên hàng đầu và tái sử dụng cache theo điểm đến + ngày.
        $candidates = array_slice($candidates, 0, 12);
        $weatherCache = [];
        $recommendations = [];

        foreach ($candidates as $item) {
            $destName = $item['tour']['destination'];
            $schedDate = $item['selected_schedule']['date'];
            $cacheKey = $destName . '|' . $schedDate;
            if (!isset($weatherCache[$cacheKey])) {
                $forecast = ThoiTietModel::getItineraryWeather(
                    [['day' => 1, 'title' => $destName, 'content' => '']],
                    $schedDate,
                    $destName
                );
                $weatherCache[$cacheKey] = $forecast[0] ?? null;
            }
            $dayWeather = $weatherCache[$cacheKey];
            $weatherAdj = $this->evaluateSmartWeather($dayWeather);
            $item['weather'] = $weatherAdj['display'];
            $item['score'] = max(35, min(99, $item['score'] + $weatherAdj['score_delta']));
            $item['weather_alert'] = $weatherAdj['alert'];
            $recommendations[] = $item;
        }

        usort($recommendations, static function (array $a, array $b): int {
            return [$b['score'], (int) $b['selected_schedule']['is_exact_date'], $b['booked_count'], $a['cost']['final_total'] * -1]
                <=> [$a['score'], (int) $a['selected_schedule']['is_exact_date'], $a['booked_count'], $b['cost']['final_total'] * -1];
        });

        foreach ($recommendations as $rank => &$item) {
            $item['badges'] = $this->buildSmartBadges($rank, $item);
            $item['explanations'] = $this->buildSmartExplanations($item, $criteria, $catalogNeeds);
            $item['alerts'] = $this->buildSmartAlerts($item, $criteria, $totalGuests);
        }
        unset($item);

        require __DIR__ . '/../views/tour/de_xuat_thong_minh.php';
    }

    /** Chọn lịch khởi hành tối ưu cho một tour theo ngày và ngân sách. */
    private function pickSmartSchedule(array $openSchedules, array $criteria, ?int $selectedDateTs): ?array
    {
        $scored = [];
        foreach ($openSchedules as $schedule) {
            $cost = DonDatModel::calculateTotals(
                $criteria['adults'],
                $criteria['children'],
                (int) $schedule['adult_price'],
                (int) $schedule['child_price']
            );
            if ($criteria['budget'] > 0 && $cost['tong_thanh_toan'] > $criteria['budget']) {
                continue;
            }
            $absDiff = $selectedDateTs !== null
                ? (int) abs(round((strtotime($schedule['date']) - $selectedDateTs) / 86400))
                : 0;
            $scored[] = [
                'schedule' => $schedule,
                'cost' => $cost,
                'abs_diff' => $absDiff,
            ];
        }

        if ($scored === []) {
            return null;
        }

        usort($scored, static function (array $a, array $b) use ($selectedDateTs): int {
            if ($selectedDateTs !== null) {
                return [$a['abs_diff'], $a['cost']['tong_thanh_toan'], $a['schedule']['date']]
                    <=> [$b['abs_diff'], $b['cost']['tong_thanh_toan'], $b['schedule']['date']];
            }
            return [$a['cost']['tong_thanh_toan'], $a['schedule']['date']]
                <=> [$b['cost']['tong_thanh_toan'], $b['schedule']['date']];
        });

        return $scored[0];
    }

    /** Quét lịch cùng tour trong phạm vi ±3 ngày để tìm phương án tiết kiệm hơn. */
    private function detectFlexibleSavings(array $openSchedules, array $selectedSchedule, array $selectedCost, array $criteria): ?array
    {
        $anchorTs = strtotime($selectedSchedule['date']);
        $totalGuests = max(1, $selectedCost['so_khach']);
        $best = null;

        foreach ($openSchedules as $alt) {
            if ((int) $alt['id'] === (int) $selectedSchedule['id']) {
                continue;
            }
            $dayDiff = (int) round((strtotime($alt['date']) - $anchorTs) / 86400);
            if ($dayDiff === 0 || abs($dayDiff) > 3) {
                continue;
            }

            $altCost = DonDatModel::calculateTotals(
                $criteria['adults'],
                $criteria['children'],
                (int) $alt['adult_price'],
                (int) $alt['child_price']
            );
            $savingsAmount = $selectedCost['tong_thanh_toan'] - $altCost['tong_thanh_toan'];
            if ($savingsAmount <= 0) {
                continue;
            }
            if ($best !== null && $savingsAmount <= $best['savings_amount']) {
                continue;
            }

            $diffText = $dayDiff > 0 ? "sau {$dayDiff} ngày" : 'trước ' . abs($dayDiff) . ' ngày';
            $perAdultDiff = max(
                (int) $selectedSchedule['adult_price'] - (int) $alt['adult_price'],
                (int) round($savingsAmount / $totalGuests)
            );
            $best = [
                'date' => $alt['date'],
                'date_formatted' => ThoiTietModel::formatVietnameseDate($alt['date']),
                'diff_text' => $diffText,
                'adult_price' => (int) $alt['adult_price'],
                'savings_amount' => $savingsAmount,
                'savings_per_adult' => $perAdultDiff,
            ];
        }

        return $best;
    }

    /** Đánh giá mức độ phù hợp mùa vụ dựa trên mùa tour và tháng khởi hành. */
    private function evaluateSmartSeason(string $tourSeason, string $departureDate): array
    {
        $month = (int) date('n', strtotime($departureDate));
        $monthSeason = match (true) {
            $month >= 2 && $month <= 4 => 'xuan',
            $month >= 5 && $month <= 8 => 'ha',
            $month >= 9 && $month <= 11 => 'thu',
            default => 'dong',
        };
        $seasonName = TourModel::SEASONS[$tourSeason] ?? 'Quanh năm';

        if ($tourSeason === 'tat_ca') {
            return [
                'status' => 'good',
                'label' => 'Phù hợp quanh năm',
                'summary' => 'Hành trình vận hành ổn định, thích hợp ghé thăm vào nhiều thời điểm trong năm.',
                'score' => 14,
            ];
        }
        if ($tourSeason === $monthSeason) {
            return [
                'status' => 'ideal',
                'label' => 'Đúng mùa đẹp nhất (' . $seasonName . ')',
                'summary' => 'Tháng khởi hành trùng với mùa vụ lý tưởng nhất để trải nghiệm điểm đến này.',
                'score' => 20,
            ];
        }

        $adjacent = [
            'xuan' => ['dong', 'ha'],
            'ha' => ['xuan', 'thu'],
            'thu' => ['ha', 'dong'],
            'dong' => ['thu', 'xuan'],
        ];
        if (in_array($monthSeason, $adjacent[$tourSeason] ?? [], true)) {
            return [
                'status' => 'good',
                'label' => 'Giao mùa dễ chịu (Mùa chuẩn: ' . $seasonName . ')',
                'summary' => 'Thời điểm chuyển mùa ôn hòa, lượng khách vừa phải và cảnh sắc vẫn nổi bật.',
                'score' => 11,
            ];
        }

        return [
            'status' => 'neutral',
            'label' => 'Khác mùa cao điểm (Đẹp nhất: ' . $seasonName . ')',
            'summary' => 'Khởi hành ngoài mùa chính của tour; bù lại dịch vụ thông thoáng hơn.',
            'score' => 5,
        ];
    }

    /** Tính điểm phù hợp sơ bộ từ 0-99 trước khi cộng/trừ yếu tố thời tiết. */
    private function scoreSmartCandidate(
        array $tour,
        array $schedule,
        array $costData,
        array $seasonInfo,
        array $matchedNeeds,
        array $criteria,
        int $dayDiff,
        bool $hasFlexSavings
    ): int {
        $score = 30;

        if ($criteria['date'] === '') {
            $score += 18;
        } elseif ($dayDiff === 0) {
            $score += 24;
        } elseif (abs($dayDiff) <= 3) {
            $score += 18;
        } elseif (abs($dayDiff) <= 7) {
            $score += 12;
        } else {
            $score += 5;
        }

        $needCount = count($criteria['needs']);
        if ($needCount === 0) {
            $score += 14;
        } else {
            $ratio = count($matchedNeeds) / $needCount;
            $score += (int) round($ratio * 24);
        }

        if ($criteria['budget'] > 0) {
            $marginRatio = max(0.0, ($criteria['budget'] - $costData['tong_thanh_toan']) / $criteria['budget']);
            $score += 8 + (int) round(min(10.0, $marginRatio * 20.0));
        } else {
            $score += 10;
        }

        $score += (int) round($seasonInfo['score'] * 0.65);

        if ((int) ($tour['featured'] ?? 0) === 1) {
            $score += 2;
        }
        if ((int) ($tour['booked_count'] ?? 0) >= 10) {
            $score += 2;
        }
        if ($hasFlexSavings) {
            $score += 2;
        }
        if ($costData['muc_giam'] > 0) {
            $score += 2;
        }

        return max(35, min(97, $score));
    }

    /** Chuẩn hóa thông tin thời tiết ngày khởi hành để hiển thị và điều chỉnh điểm. */
    private function evaluateSmartWeather(?array $dayWeather): array
    {
        if ($dayWeather === null) {
            return [
                'score_delta' => 0,
                'alert' => null,
                'display' => [
                    'temperature' => '22°C – 29°C',
                    'condition' => 'Ổn định theo mùa',
                    'note' => 'Thời tiết nhìn chung thuận lợi cho tham quan ngoài trời (Khí hậu dự báo theo mùa).',
                ],
            ];
        }

        $rain = (int) ($dayWeather['rain'] ?? 20);
        $tempMin = (int) ($dayWeather['temp_min'] ?? 20);
        $tempMax = (int) ($dayWeather['temp_max'] ?? 28);
        $sourceLabel = trim((string) ($dayWeather['source_label'] ?? 'Khí hậu theo mùa'));
        $advice = trim((string) ($dayWeather['advice'] ?? ''));

        $delta = 0;
        $alert = null;
        if ($rain >= 65) {
            $delta = -4;
            $alert = 'Khả năng có mưa khá cao (' . $rain . '%) tại ' . ($dayWeather['location'] ?? 'điểm đến') . ', nên chuẩn bị áo mưa gọn và bọc chống nước.';
        } elseif ($tempMin <= 11) {
            $delta = -2;
            $alert = 'Nhiệt độ xuống thấp (' . $tempMin . '°C), lưu ý trang phục giữ ấm cho đoàn.';
        } elseif ($tempMax >= 35) {
            $delta = -2;
            $alert = 'Ban ngày có thể nắng gắt tới ' . $tempMax . '°C, cần chuẩn bị mũ nón và kem chống nắng.';
        } elseif ($rain <= 30) {
            $delta = 3;
        }

        return [
            'score_delta' => $delta,
            'alert' => $alert,
            'display' => [
                'temperature' => (string) ($dayWeather['temp_range'] ?? "{$tempMin}°C – {$tempMax}°C"),
                'condition' => (string) ($dayWeather['status'] ?? 'Thuận lợi'),
                'note' => $advice !== '' ? $advice . ' (' . $sourceLabel . ').' : $sourceLabel,
            ],
        ];
    }

    private function buildSmartBadges(int $rank, array $item): array
    {
        $badges = [];
        if ($rank === 0) {
            $badges[] = ['type' => 'primary', 'icon' => '🏆', 'label' => 'Đề xuất hàng đầu'];
        }
        if ($item['selected_schedule']['is_exact_date']) {
            $badges[] = ['type' => 'success', 'icon' => '📅', 'label' => 'Đúng ngày khởi hành'];
        }
        if ($item['flexible_savings'] !== null) {
            $badges[] = ['type' => 'info', 'icon' => '💡', 'label' => 'Lịch ±3 ngày tiết kiệm hơn'];
        }
        if ($item['season']['status'] === 'ideal') {
            $badges[] = ['type' => 'success', 'icon' => '🌸', 'label' => 'Đúng mùa đẹp'];
        }
        if ($item['cost']['discount_percent'] > 0 && count($badges) < 3) {
            $badges[] = ['type' => 'primary', 'icon' => '👥', 'label' => 'Ưu đãi nhóm -' . $item['cost']['discount_percent'] . '%'];
        }
        return array_slice($badges, 0, 3);
    }

    private function buildSmartExplanations(array $item, array $criteria, array $catalogNeeds): array
    {
        $explanations = [];
        $schedule = $item['selected_schedule'];

        if ($criteria['date'] !== '') {
            if ($schedule['is_exact_date']) {
                $explanations[] = 'Khởi hành đúng ngày ' . $schedule['date_formatted'] . ' và còn đủ ' . $schedule['capacity'] . ' chỗ cho đoàn.';
            } else {
                $offset = $schedule['day_diff'] > 0 ? 'sau ' . $schedule['day_diff'] . ' ngày' : 'trước ' . abs($schedule['day_diff']) . ' ngày';
                $explanations[] = 'Gần nhất với ngày bạn chọn (' . $offset . ': ' . $schedule['date_formatted'] . '), còn ' . $schedule['capacity'] . ' chỗ mở đặt.';
            }
        } else {
            $explanations[] = 'Đề xuất lịch khởi hành tối ưu chi phí nhất vào ' . $schedule['date_formatted'] . ' (còn ' . $schedule['capacity'] . ' chỗ).';
        }

        if ($criteria['budget'] > 0) {
            $savedBudget = $criteria['budget'] - $item['cost']['final_total'];
            $costText = 'Tổng chi phí ' . number_format($item['cost']['final_total'], 0, ',', '.') . ' ₫ nằm trong ngân sách (dư ' . number_format($savedBudget, 0, ',', '.') . ' ₫)';
            if ($item['cost']['discount_percent'] > 0) {
                $costText .= ' nhờ đã trừ ưu đãi nhóm ' . $item['cost']['discount_percent'] . '%';
            }
            $explanations[] = $costText . '.';
        } elseif ($item['cost']['discount_percent'] > 0) {
            $explanations[] = 'Đoàn ' . $item['cost']['total_guests'] . ' khách được tự động giảm ' . $item['cost']['discount_percent'] . '% tổng giá tour.';
        }

        if (!empty($item['matched_needs'])) {
            $matchedLabels = array_map(
                static fn(string $code): string => $catalogNeeds[$code] ?? $code,
                $item['matched_needs']
            );
            $explanations[] = 'Phù hợp trực tiếp với nhu cầu đã chọn: ' . implode(', ', $matchedLabels) . '.';
        } elseif ($item['booked_count'] > 0) {
            $explanations[] = 'Hành trình được ưa chuộng với ' . $item['booked_count'] . ' lượt khách đã đặt.';
        }

        if ($item['season']['status'] === 'ideal') {
            $explanations[] = $item['season']['label'] . ' kết hợp dự báo thời tiết ' . mb_strtolower($item['weather']['condition'], 'UTF-8') . '.';
        }

        return $explanations;
    }

    private function buildSmartAlerts(array $item, array $criteria, int $totalGuests): array
    {
        $alerts = [];
        $seatsLeft = (int) $item['selected_schedule']['capacity'];
        if ($seatsLeft <= $totalGuests + 4) {
            $alerts[] = 'Lịch này chỉ còn đúng ' . $seatsLeft . ' chỗ trống; nên giữ chỗ sớm nếu đoàn chốt ngày.';
        }
        if ($criteria['date'] !== '' && !$item['selected_schedule']['is_exact_date']) {
            $alerts[] = 'Chưa có lịch trùng khít ngày ' . date('d/m/Y', strtotime($criteria['date'])) . '; hệ thống đã gợi ý ngày mở đặt gần nhất.';
        }
        if (!empty($criteria['needs']) && count($item['matched_needs']) === 0) {
            $alerts[] = 'Hành trình chưa trùng hết các nhu cầu bạn đánh dấu nhưng đáp ứng tốt điều kiện điểm đến, ngày đi và ngân sách.';
        }
        if ($item['season']['status'] === 'neutral') {
            $alerts[] = $item['season']['label'] . '.';
        }
        if (!empty($item['weather_alert'])) {
            $alerts[] = $item['weather_alert'];
        }
        return $alerts;
    }
}
