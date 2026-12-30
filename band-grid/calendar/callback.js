(() => {
  const received = new URLSearchParams(window.location.search);
  window.history.replaceState(null, '', window.location.pathname);

  const state = received.get('state');
  const code = received.get('code');
  const error = received.get('error');
  const status = document.getElementById('status');
  if (!state || !/^[\w-]{32,128}$/.test(state) ||
      Boolean(code) === Boolean(error) || (code && code.length > 4096) ||
      (error && !/^[\w-]{1,128}$/.test(error))) {
    status.textContent = '연결 정보가 만료되었거나 올바르지 않습니다. Band Grid에서 다시 시도해 주세요.';
    return;
  }

  const target = new URL('myband://schedule');
  target.searchParams.set('calendar_state', state);
  target.searchParams.set(code ? 'calendar_code' : 'calendar_error', code || error);
  const openApp = document.getElementById('open-app');
  openApp.href = target.href;
  openApp.hidden = false;
  status.textContent = '앱이 자동으로 열리지 않으면 아래 버튼을 눌러 주세요.';
  window.location.assign(target.href);
})();
