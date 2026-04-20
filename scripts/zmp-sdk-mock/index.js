// ZMP SDK Mock — for development without actual Zalo environment
// In production ZMP, these are provided by the Zalo Mini App container

module.exports = {
  getUserInfo: () => Promise.resolve({ userInfo: { id: "mock", name: "Dev User", avatar: "" } }),
  getPhoneNumber: (opts) => opts.success && opts.success({ token: "mock-token" }),
  openPhone: () => {},
  share: () => Promise.resolve(),
  navigateTo: (opts) => { window.location.href = opts.url; },
  navigateBack: () => window.history.back(),
  showToast: (opts) => console.log("[Toast]", opts.message),
  setTitle: (title) => { document.title = title; },
};
