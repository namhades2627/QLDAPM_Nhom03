<?php

/** Dữ liệu tổng quan chỉ đọc; không thay đổi nghiệp vụ tour. */
class AdminModel
{
    /** @var PDO */
    private $connection;

    public function __construct(PDO $connection)
    {
        $this->connection = $connection;
    }

    public function getOverview(DateTimeImmutable $now): array
    {
        $totals = $this->connection->query(
            "SELECT COUNT(*) AS tours, COALESCE(SUM(trang_thai = 'published'), 0) AS published FROM tour"
        )->fetch();
        $destinations = $this->connection->query('SELECT COUNT(*) FROM diem_den WHERE dang_hoat_dong = 1')->fetchColumn();
        $query = $this->connection->prepare(
            "SELECT COUNT(*) FROM lich_khoi_hanh WHERE trang_thai = 'open' AND ngay_khoi_hanh >= ?"
        );
        $query->execute([$now->format('Y-m-d')]);
        $scheduleCount = (int) $query->fetchColumn();
        $query = $this->connection->prepare(
            "SELECT t.ma_tour, t.ten_tour, l.ngay_khoi_hanh, l.diem_khoi_hanh, l.gia_nguoi_lon
             FROM lich_khoi_hanh l JOIN tour t ON t.id_tour = l.id_tour
             WHERE l.trang_thai = 'open' AND l.ngay_khoi_hanh >= ?
             ORDER BY l.ngay_khoi_hanh, l.id_lich_khoi_hanh LIMIT 5"
        );
        $query->execute([$now->format('Y-m-d')]);
        $schedules = $query->fetchAll();
        $groups = $this->connection->query(
            'SELECT k.loai_tour, COUNT(*) AS total FROM tour t
             JOIN diem_den d ON d.id_diem_den = t.id_diem_den_chinh
             JOIN khu_vuc_tour k ON k.ma_khu_vuc = d.ma_khu_vuc GROUP BY k.loai_tour'
        )->fetchAll(PDO::FETCH_KEY_PAIR);
        return [
            'tours' => (int) $totals['tours'], 'published' => (int) $totals['published'],
            'destinations' => (int) $destinations, 'schedule_count' => $scheduleCount,
            'schedules' => $schedules, 'groups' => $groups,
        ];
    }

    /** Dữ liệu tóm tắt cho hai icon Tin nhắn & Thông báo trên thanh topbar quản trị. */
    public function getTopbarData(): array
    {
        $messages = [];
        $messagesCount = 0;
        $alerts = [];
        $alertsCount = 0;

        try {
            $messagesCount = (int) $this->connection->query(
                "SELECT COUNT(*) FROM yeu_cau_tu_van WHERE trang_thai IN ('moi', 'dang_xu_ly')"
            )->fetchColumn();
            $messages = $this->connection->query(
                "SELECT id_yeu_cau, ho_ten, chu_de, noi_dung, trang_thai, cap_nhat_luc
                 FROM yeu_cau_tu_van
                 ORDER BY CASE trang_thai WHEN 'moi' THEN 0 WHEN 'dang_xu_ly' THEN 1 ELSE 2 END, cap_nhat_luc DESC, id_yeu_cau DESC
                 LIMIT 5"
            )->fetchAll(PDO::FETCH_ASSOC);
        } catch (Throwable) {
            $messages = [];
            $messagesCount = 0;
        }

        try {
            $pendingCount = (int) $this->connection->query(
                "SELECT COUNT(*) FROM don_dat_tour WHERE trang_thai = 'cho_xac_nhan'"
            )->fetchColumn();
            $pendingOrders = $this->connection->query(
                "SELECT ma_don, ho_ten, ten_tour, so_nguoi_lon, so_tre_em, tong_thanh_toan, tao_luc
                 FROM don_dat_tour
                 WHERE trang_thai = 'cho_xac_nhan'
                 ORDER BY tao_luc DESC, id_don_dat DESC
                 LIMIT 4"
            )->fetchAll(PDO::FETCH_ASSOC);
            foreach ($pendingOrders as $order) {
                $guests = (int) $order['so_nguoi_lon'] + (int) $order['so_tre_em'];
                $alerts[] = [
                    'type' => 'order',
                    'title' => 'Đơn chờ xác nhận · ' . $order['ma_don'],
                    'desc' => $order['ho_ten'] . ' · ' . $order['ten_tour'] . ' (' . $guests . ' khách · ' . number_format((float) $order['tong_thanh_toan'], 0, ',', '.') . ' ₫)',
                    'time' => (string) $order['tao_luc'],
                    'url' => 'index.php?action=orders&id=' . rawurlencode((string) $order['ma_don']),
                ];
            }
            $alertsCount += $pendingCount;
        } catch (Throwable) {
            // Bỏ qua nếu bảng chưa sẵn sàng.
        }

        try {
            $hasReplyColumn = (bool) $this->connection->query("SHOW COLUMNS FROM `danh_gia_tour` LIKE 'phan_hoi_admin'")->fetch();
            $reviewFilter = $hasReplyColumn
                ? "dg.trang_thai = 'hien_thi' AND (dg.phan_hoi_admin IS NULL OR dg.phan_hoi_admin = '')"
                : "dg.trang_thai = 'hien_thi'";
            $unrepliedCount = (int) $this->connection->query(
                "SELECT COUNT(*) FROM danh_gia_tour dg WHERE $reviewFilter"
            )->fetchColumn();
            $unreplied = $this->connection->query(
                "SELECT dg.so_sao, dg.noi_dung, dg.tao_luc, tk.ho_ten, t.ten_tour
                 FROM danh_gia_tour dg
                 JOIN tai_khoan tk ON tk.id_tai_khoan = dg.id_tai_khoan
                 JOIN tour t ON t.id_tour = dg.id_tour
                 WHERE $reviewFilter
                 ORDER BY dg.tao_luc DESC, dg.id_danh_gia DESC
                 LIMIT 3"
            )->fetchAll(PDO::FETCH_ASSOC);
            $alertPrefix = $hasReplyColumn ? 'Đánh giá ' : 'Bình luận mới · ';
            $alertSuffix = $hasReplyColumn ? '★ chưa phản hồi' : '★';
            foreach ($unreplied as $rev) {
                $alerts[] = [
                    'type' => 'review',
                    'title' => $alertPrefix . (int) $rev['so_sao'] . $alertSuffix,
                    'desc' => $rev['ho_ten'] . ' · ' . $rev['ten_tour'],
                    'time' => (string) $rev['tao_luc'],
                    'url' => 'index.php?action=danh_gia',
                ];
            }
            $alertsCount += $unrepliedCount;
        } catch (Throwable) {
            // Bỏ qua nếu bảng danh_gia_tour chưa tồn tại.
        }

        usort($alerts, static fn(array $a, array $b): int => strcmp($b['time'], $a['time']));
        $alerts = array_slice($alerts, 0, 6);

        return [
            'messages_count' => $messagesCount,
            'messages' => $messages,
            'alerts_count' => $alertsCount,
            'alerts' => $alerts,
        ];
    }
}
