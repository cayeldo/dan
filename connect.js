const refresh = document.getElementById('sync-refresh');
if (refresh) {
    const readyAt = Date.now() + Number(refresh.dataset.wait) * 1000;
    function countdown() {
        const seconds = Math.ceil((readyAt - Date.now()) / 1000);
        refresh.disabled = seconds > 0;
        if (seconds > 0) {
            refresh.textContent = 'Refresh in ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
            setTimeout(countdown, 1000);
        } else {
            refresh.textContent = 'Refresh connection';
            document.getElementById('sync-wait')?.remove();
        }
    }
    countdown();
}
