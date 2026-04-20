// ZMP UI Mock — minimal component stubs for development
const React = require("react");

const createComponent = (tag, defaultProps = {}) =>
  React.forwardRef(({ children, ...props }, ref) =>
    React.createElement(tag, { ...defaultProps, ...props, ref }, children)
  );

module.exports = {
  Page: createComponent("div"),
  Box: createComponent("div"),
  Text: createComponent("span"),
  Button: createComponent("button"),
  Input: createComponent("input"),
  Sheet: ({ visible, children }) => visible ? React.createElement("div", { className: "zmp-sheet" }, children) : null,
  Modal: ({ visible, children }) => visible ? React.createElement("div", { className: "zmp-modal" }, children) : null,
  Spinner: ({ visible }) => visible ? React.createElement("div", { className: "zmp-spinner" }, "⏳") : null,
  Swiper: createComponent("div"),
  SwiperSlide: createComponent("div"),
  Avatar: ({ src, size }) => React.createElement("img", { src, width: size || 40, height: size || 40, style: { borderRadius: "50%" } }),
  Icon: ({ icon }) => React.createElement("span", { className: "zmp-icon" }, icon),
  List: createComponent("ul"),
  ListItem: createComponent("li"),
};
