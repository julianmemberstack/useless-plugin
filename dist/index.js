import { jsxs, Fragment, jsx } from "data:text/javascript,export const jsx=window.__SHIPSTUDIO_REACT__.createElement;export const jsxs=window.__SHIPSTUDIO_REACT__.createElement;export const Fragment=window.__SHIPSTUDIO_REACT__.Fragment;";
import { useState, useEffect } from "data:text/javascript,export default window.__SHIPSTUDIO_REACT__;export const useState=window.__SHIPSTUDIO_REACT__.useState;export const useEffect=window.__SHIPSTUDIO_REACT__.useEffect;export const useCallback=window.__SHIPSTUDIO_REACT__.useCallback;export const useMemo=window.__SHIPSTUDIO_REACT__.useMemo;export const useRef=window.__SHIPSTUDIO_REACT__.useRef;export const useContext=window.__SHIPSTUDIO_REACT__.useContext;export const createElement=window.__SHIPSTUDIO_REACT__.createElement;export const Fragment=window.__SHIPSTUDIO_REACT__.Fragment;";
const _w = window;
function useTheme() {
  const React = _w.__SHIPSTUDIO_REACT__;
  const CtxRef = _w.__SHIPSTUDIO_PLUGIN_CONTEXT_REF__;
  if (CtxRef && (React == null ? void 0 : React.useContext)) {
    const ctx = React.useContext(CtxRef);
    if (ctx) return ctx.theme;
  }
  const directCtx = _w.__SHIPSTUDIO_PLUGIN_CONTEXT__;
  if (directCtx) return directCtx.theme;
  throw new Error("Plugin context not available.");
}
function UselessModal({ onClose }) {
  const theme = useTheme();
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      onClick: onClose,
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1e4
      },
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          onClick: (e) => e.stopPropagation(),
          style: {
            width: 360,
            borderRadius: 12,
            background: theme.bgPrimary,
            color: theme.textPrimary,
            border: `1px solid ${theme.border}`,
            padding: "32px 24px",
            textAlign: "center"
          },
          children: [
            /* @__PURE__ */ jsx("div", { style: { fontSize: 48, marginBottom: 16 }, children: "🙃" }),
            /* @__PURE__ */ jsx("div", { style: { fontSize: 16, fontWeight: 600, marginBottom: 8 }, children: "This plugin is useless" }),
            /* @__PURE__ */ jsx("div", { style: { fontSize: 13, color: theme.textMuted, marginBottom: 24 }, children: "It does absolutely nothing. You're welcome." }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: onClose,
                className: "btn-secondary",
                style: { fontSize: 13, cursor: "pointer" },
                children: "OK"
              }
            )
          ]
        }
      )
    }
  );
}
function ToolbarButton() {
  const [modalOpen, setModalOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setModalOpen(true),
        title: "Useless Plugin",
        className: "toolbar-icon-btn",
        children: /* @__PURE__ */ jsxs("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
          /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
          /* @__PURE__ */ jsx("path", { d: "M8 14s1.5 2 4 2 4-2 4-2" }),
          /* @__PURE__ */ jsx("line", { x1: "9", y1: "9", x2: "9.01", y2: "9" }),
          /* @__PURE__ */ jsx("line", { x1: "15", y1: "9", x2: "15.01", y2: "9" })
        ] })
      }
    ),
    modalOpen && /* @__PURE__ */ jsx(UselessModal, { onClose: () => setModalOpen(false) })
  ] });
}
const name = "Useless Plugin";
const slots = {
  toolbar: ToolbarButton
};
function onActivate() {
  console.log("[useless-plugin] Activated. Not that it matters.");
}
function onDeactivate() {
  console.log("[useless-plugin] Deactivated. You won't notice a difference.");
}
export {
  name,
  onActivate,
  onDeactivate,
  slots
};
