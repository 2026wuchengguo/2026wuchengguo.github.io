/* ============================================================
   登录 / 注册页：本地账号校验，登录状态保存在 localStorage
   ============================================================ */

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const tabs = document.querySelectorAll(".tab");

/* 登录成功后的跳转地址（只允许本站页面） */
function nextPage() {
  const redirect = new URLSearchParams(location.search).get("redirect");
  if (redirect && /^[a-z]+\.html$/.test(redirect)) return redirect;
  return "index.html";
}

/* 切换登录 / 注册 */
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    const isLogin = tab.dataset.tab === "login";
    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;
  });
});

/* 登录 */
loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const account = document.getElementById("loginAccount").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!account || !password) {
    toast("请输入账号和密码", true);
    return;
  }

  const user = getUsers().find(item =>
    (item.userName === account || item.phone === account) && item.password === password
  );

  if (!user) {
    toast("账号或密码错误", true);
    return;
  }

  setCurrentUser({ userName: user.userName, phone: user.phone, address: user.address });
  toast("登录成功");
  setTimeout(() => { location.href = nextPage(); }, 700);
});

/* 注册 */
registerForm.addEventListener("submit", event => {
  event.preventDefault();

  const userName = document.getElementById("regName").value.trim();
  const password = document.getElementById("regPassword").value;
  const phone = document.getElementById("regPhone").value.trim();
  const address = document.getElementById("regAddress").value.trim();

  if (!userName || !password || !phone || !address) {
    toast("请把注册信息填写完整", true);
    return;
  }

  const users = getUsers();

  if (users.some(item => item.userName === userName)) {
    toast("该学号已注册", true);
    return;
  }
  if (users.some(item => item.phone === phone)) {
    toast("该手机号已注册", true);
    return;
  }

  const newUser = { userName: userName, password: password, phone: phone, address: address };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser({ userName: newUser.userName, phone: newUser.phone, address: newUser.address });
  toast("注册成功，已自动登录");
  setTimeout(() => { location.href = nextPage(); }, 800);
});
