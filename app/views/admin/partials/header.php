<?php
/**
 * Khung quản trị dùng chung; chỉ thay nội dung chính giữa header và footer.
 * @var array $account
 * @var string $roleName
 * @var string $csrfToken
 * @var string $adminSection
 * @var string $avatarUrl
 */
$adminSection = $adminSection ?? 'dashboard';
$avatarUrl = $avatarUrl ?? '';
$adminTitle = ['dashboard' => 'Bảng điều khiển', 'orders' => 'Quản lý đơn đặt', 'thong_ke' => 'Thống kê đặt tour', 'accounts' => 'Quản lý tài khoản', 'customers' => 'Quản lý khách hàng', 'danh_muc' => 'Quản lý danh mục', 'tours' => 'Quản lý tour', 'schedules' => 'Lịch khởi hành', 'yeu_cau_tu_van' => 'Yêu cầu tư vấn', 'danh_gia' => 'Quản lý bình luận', 'profile' => 'Hồ sơ cá nhân', 'password' => 'Đổi mật khẩu'][$adminSection] ?? 'Bảng điều khiển';
$adminTopbar = is_array($GLOBALS['adminTopbarData'] ?? null)
    ? $GLOBALS['adminTopbarData']
    : ['messages_count' => 0, 'messages' => [], 'alerts_count' => 0, 'alerts' => []];
$adminMsgCount = (int) ($adminTopbar['messages_count'] ?? 0);
$adminAlertCount = (int) ($adminTopbar['alerts_count'] ?? 0);
$adminTopicNames = [
    'tu_van_tour' => 'Tư vấn tour',
    'dat_tour_doan' => 'Tour đoàn',
    'thanh_toan_ve' => 'Thanh toán & vé',
    'gop_y_dich_vu' => 'Góp ý dịch vụ',
];
$adminMsgStatuses = ['moi' => 'Mới', 'dang_xu_ly' => 'Đang xử lý', 'da_xu_ly' => 'Đã xử lý'];
$escape = static function ($value): string { return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8'); };
?>
<!doctype html>
<html lang="vi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= $escape($adminTitle) ?> | OnTrip</title>
    <link rel="icon" type="image/svg+xml" href="../public/assets/images/favicon.svg">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <link rel="stylesheet" href="../public/assets/css/style.css?v=<?= filemtime(__DIR__ . '/../../../../public/assets/css/style.css') ?>">
    <script src="../public/assets/js/script.js?v=<?= filemtime(__DIR__ . '/../../../../public/assets/js/script.js') ?>" defer></script>
</head>
<body class="admin-page admin-accounts-page">
<svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="a-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></symbol>
    <symbol id="a-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></symbol>
    <symbol id="a-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>
    <symbol id="a-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></symbol>
    <symbol id="a-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 5a3 3 0 0 1 0 6m3 4a5 5 0 0 1 3 5v1"/></symbol>
    <symbol id="a-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></symbol>
    <symbol id="a-edit" viewBox="0 0 24 24"><path d="m16 3 5 5-12 12-6 1 1-6L16 3Zm-3 3 5 5"/></symbol>
    <symbol id="a-lock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/></symbol>
    <symbol id="a-trash" viewBox="0 0 24 24"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></symbol>
    <symbol id="a-unlock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0m-4 9v2"/></symbol>
    <symbol id="a-exit" viewBox="0 0 24 24"><path d="M9 4H4v16h5m5-14 6 6-6 6M9 12h11"/></symbol>
    <symbol id="a-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
    <symbol id="a-message" viewBox="0 0 24 24"><path d="M21 14a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8Z"/><path d="M7 8h10M7 12h6"/></symbol>
    <symbol id="a-bell" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></symbol>
    <symbol id="a-key" viewBox="0 0 24 24"><circle cx="8" cy="8" r="5"/><path d="m12 12 9 9m-5-5 3-3m-6 0 3-3"/></symbol>
    <symbol id="a-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="a-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2m-8 3h2"/></symbol>
    <symbol id="a-tour" viewBox="0 0 24 24"><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/></symbol>
    <symbol id="a-orders" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 10h6m-6 4h6m-6 4h4"/></symbol>
    <symbol id="a-chart" viewBox="0 0 24 24"><path d="M4 20h16M7 16v-5m5 5V6m5 10v-8"/></symbol>
    <symbol id="a-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></symbol>
    <symbol id="a-shield" viewBox="0 0 24 24"><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/></symbol>
</svg>
<a class="skip-link" href="#admin-content">Đi đến nội dung</a>
<div class="admin-layout" data-admin-layout>
    <button class="admin-accounts-backdrop" type="button" data-admin-accounts-backdrop aria-label="Đóng menu quản trị" hidden></button>
    <aside class="admin-sidebar" id="admin-sidebar" aria-label="Thanh bên quản trị">
        <a class="brand admin-brand" href="index.php" aria-label="OnTrip quản trị">
            <svg class="brand-mark" viewBox="0 0 44 50" aria-hidden="true"><path d="M22 3C11.8 3 5 10.2 5 19c0 12 17 27 17 27s17-15 17-27C39 10.2 32.2 3 22 3Z"/><circle cx="22" cy="19" r="6.5"/></svg>
            <span class="brand-word">On<span>Trip</span></span>
            <span class="admin-brand-role"><?= $account['vai_tro'] === 'admin' ? 'ADMIN' : 'STAFF' ?></span>
        </a>
        <nav aria-label="Điều hướng quản trị" class="admin-navigation">
            <p class="admin-sidebar-label">HỆ THỐNG</p>
            <a class="admin-nav-link<?= $adminSection === 'dashboard' ? ' is-active' : '' ?>" href="index.php" <?= $adminSection === 'dashboard' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-grid"/></svg><span>Bảng điều khiển</span></a>
            <?php if ($account['vai_tro'] === 'admin'): ?>
            <a class="admin-nav-link<?= $adminSection === 'accounts' ? ' is-active' : '' ?>" href="index.php?action=accounts" <?= $adminSection === 'accounts' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-users"/></svg><span>Quản lý tài khoản</span></a>
            <?php endif; ?>
            <p class="admin-sidebar-label">DỮ LIỆU ĐIỀU HÀNH</p>
            <a class="admin-nav-link<?= $adminSection === 'tours' ? ' is-active' : '' ?>" href="index.php?action=tours" <?= $adminSection === 'tours' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-tour"/></svg><span>Quản lý tour</span></a>
            <a class="admin-nav-link<?= $adminSection === 'danh_muc' ? ' is-active' : '' ?>" href="index.php?action=danh_muc" <?= $adminSection === 'danh_muc' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-grid"/></svg><span>Quản lý danh mục</span></a>
            <a class="admin-nav-link<?= $adminSection === 'orders' ? ' is-active' : '' ?>" href="index.php?action=orders" <?= $adminSection === 'orders' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-orders"/></svg><span>Quản lý đơn đặt</span></a>
            <a class="admin-nav-link<?= $adminSection === 'thong_ke' ? ' is-active' : '' ?>" href="index.php?action=thong_ke" <?= $adminSection === 'thong_ke' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-chart"/></svg><span>Thống kê đặt tour</span></a>
            <a class="admin-nav-link<?= $adminSection === 'yeu_cau_tu_van' ? ' is-active' : '' ?>" href="index.php?action=yeu_cau_tu_van" <?= $adminSection === 'yeu_cau_tu_van' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-message"/></svg><span>Yêu cầu tư vấn</span></a>
            <?php if ($account['vai_tro'] === 'admin'): ?>
            <a class="admin-nav-link<?= $adminSection === 'customers' ? ' is-active' : '' ?>" href="index.php?action=customers" <?= $adminSection === 'customers' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-user"/></svg><span>Quản lý khách hàng</span></a>
            <?php endif; ?>
            <a class="admin-nav-link<?= $adminSection === 'schedules' ? ' is-active' : '' ?>" href="index.php?action=lich_khoi_hanh" <?= $adminSection === 'schedules' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-calendar"/></svg><span>Lịch khởi hành</span></a>
            <a class="admin-nav-link<?= $adminSection === 'danh_gia' ? ' is-active' : '' ?>" href="index.php?action=danh_gia" <?= $adminSection === 'danh_gia' ? 'aria-current="page"' : '' ?>><svg class="icon"><use href="#a-message"/></svg><span>Quản lý bình luận</span></a>
        </nav>
        <div class="admin-sidebar-bottom">
            <a class="admin-nav-link" href="../public/index.php"><svg class="icon"><use href="#a-arrow"/></svg><span>Về website</span></a>
            <div class="admin-sidebar-caption">OnTrip · Quản trị & vận hành</div>
        </div>
    </aside>
    <div class="admin-workspace">
        <header class="admin-topbar">
            <div class="admin-topbar-start">
                <button class="icon-button" type="button" data-admin-toggle aria-label="Thu gọn thanh bên" aria-controls="admin-sidebar" aria-expanded="true"><svg class="icon"><use href="#a-menu"/></svg></button>
                <span>Quản trị <b>/</b> <strong><?= $escape($adminTitle) ?></strong></span>
            </div>
            <div class="admin-topbar-actions">
                <div class="admin-topbar-popover" data-admin-popover>
                    <button class="icon-button admin-toolbar-icon" type="button" data-admin-popover-toggle aria-label="Tin nhắn tư vấn<?= $adminMsgCount > 0 ? ', ' . $adminMsgCount . ' cần xử lý' : '' ?>" title="Tin nhắn tư vấn" aria-expanded="false" aria-controls="admin-messages-menu">
                        <svg class="icon" aria-hidden="true"><use href="#a-message"/></svg>
                        <?php if ($adminMsgCount > 0): ?><span class="admin-toolbar-badge" aria-hidden="true"><?= $adminMsgCount > 99 ? '99+' : $adminMsgCount ?></span><?php endif; ?>
                    </button>
                    <div class="admin-topbar-menu" id="admin-messages-menu" role="region" aria-label="Yêu cầu tư vấn gần đây" hidden>
                        <div class="admin-topbar-menu-head">
                            <strong>Tin nhắn tư vấn</strong>
                            <span><?= $adminMsgCount ?> chờ xử lý</span>
                        </div>
                        <?php if (empty($adminTopbar['messages'])): ?>
                            <p class="admin-topbar-empty">Chưa có yêu cầu tư vấn nào.</p>
                        <?php else: ?>
                            <div class="admin-topbar-list">
                                <?php foreach ($adminTopbar['messages'] as $msg): ?>
                                <a class="admin-topbar-item<?= in_array($msg['trang_thai'], ['moi', 'dang_xu_ly'], true) ? ' is-unread' : '' ?>" href="index.php?action=yeu_cau_tu_van&amp;view=<?= (int) $msg['id_yeu_cau'] ?>">
                                    <div class="admin-topbar-item-top">
                                        <strong><?= $escape($msg['ho_ten']) ?></strong>
                                        <span class="admin-chat-status status-<?= $escape($msg['trang_thai']) ?>"><?= $escape($adminMsgStatuses[$msg['trang_thai']] ?? $msg['trang_thai']) ?></span>
                                    </div>
                                    <span class="admin-topbar-topic"><?= $escape($adminTopicNames[$msg['chu_de']] ?? $msg['chu_de']) ?></span>
                                    <p><?= $escape(mb_strimwidth((string) $msg['noi_dung'], 0, 72, '…', 'UTF-8')) ?></p>
                                    <time><?= date('d/m/Y H:i', strtotime((string) $msg['cap_nhat_luc'])) ?></time>
                                </a>
                                <?php endforeach; ?>
                            </div>
                        <?php endif; ?>
                        <a class="admin-topbar-all" href="index.php?action=yeu_cau_tu_van">Mở hộp thư tư vấn →</a>
                    </div>
                </div>

                <div class="admin-topbar-popover" data-admin-popover>
                    <button class="icon-button admin-toolbar-icon" type="button" data-admin-popover-toggle aria-label="Thông báo vận hành<?= $adminAlertCount > 0 ? ', ' . $adminAlertCount . ' mục cần xử lý' : '' ?>" title="Thông báo" aria-expanded="false" aria-controls="admin-alerts-menu">
                        <svg class="icon" aria-hidden="true"><use href="#a-bell"/></svg>
                        <?php if ($adminAlertCount > 0): ?><span class="admin-toolbar-badge" aria-hidden="true"><?= $adminAlertCount > 99 ? '99+' : $adminAlertCount ?></span><?php endif; ?>
                    </button>
                    <div class="admin-topbar-menu" id="admin-alerts-menu" role="region" aria-label="Thông báo quản trị" hidden>
                        <div class="admin-topbar-menu-head">
                            <strong>Thông báo cần xử lý</strong>
                            <span><?= $adminAlertCount ?> mục</span>
                        </div>
                        <?php if (empty($adminTopbar['alerts'])): ?>
                            <p class="admin-topbar-empty">Hiện không có đơn chờ duyệt hoặc đánh giá mới chưa phản hồi.</p>
                        <?php else: ?>
                            <div class="admin-topbar-list">
                                <?php foreach ($adminTopbar['alerts'] as $alert): ?>
                                <a class="admin-topbar-item is-unread" href="<?= $escape($alert['url']) ?>">
                                    <div class="admin-topbar-item-top">
                                        <strong><?= $escape($alert['title']) ?></strong>
                                    </div>
                                    <p><?= $escape($alert['desc']) ?></p>
                                    <time><?= date('d/m/Y H:i', strtotime((string) $alert['time'])) ?></time>
                                </a>
                                <?php endforeach; ?>
                            </div>
                        <?php endif; ?>
                        <a class="admin-topbar-all" href="index.php?action=orders&amp;status=cho_xac_nhan">Xem đơn chờ xác nhận →</a>
                    </div>
                </div>

                <div class="admin-account-dropdown" data-admin-account>
                    <button class="admin-user" type="button" data-admin-account-toggle aria-expanded="false" aria-controls="admin-account-menu" aria-label="Mở menu tài khoản">
                        <span class="admin-avatar"><?php if ($avatarUrl !== ''): ?><img src="<?= $escape($avatarUrl) ?>" alt="Ảnh đại diện"><?php else: ?><svg class="icon"><use href="#a-user"/></svg><?php endif; ?></span>
                        <span><strong><?= $escape($account['ho_ten']) ?></strong><small><?= $escape($roleName) ?></small></span>
                        <svg class="icon admin-account-chevron"><use href="#a-down"/></svg>
                    </button>
                    <div class="admin-account-menu" id="admin-account-menu" hidden>
                        <a class="admin-account-item" href="index.php?action=profile"><svg class="icon"><use href="#a-user"/></svg>Hồ sơ cá nhân</a>
                        <a class="admin-account-item" href="index.php?action=password"><svg class="icon"><use href="#a-key"/></svg>Đổi mật khẩu</a>
                        <form method="post" action="index.php?action=logout">
                            <input type="hidden" name="csrf_token" value="<?= $escape($csrfToken) ?>">
                            <button class="admin-account-item admin-account-signout" type="submit"><svg class="icon"><use href="#a-exit"/></svg>Đăng xuất</button>
                        </form>
                    </div>
                </div>
            </div>
        </header>
        <main class="admin-content" id="admin-content">
