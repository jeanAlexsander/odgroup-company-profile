const reveal = "[data-reveal]";
const ready = "data-reveal-ready";
const shown = "data-shown";

function collectReveals(nodes: NodeList, targets: Set<Element>) {
  for (const node of nodes) {
    if (!(node instanceof Element)) continue;
    if (node.matches(reveal)) targets.add(node);
    node.querySelectorAll(reveal).forEach((target) => targets.add(target));
  }
}

export function watchReveals(root: HTMLElement) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const observer = typeof IntersectionObserver === "function"
    ? new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting && root.contains(target)) show(target);
        }
      })
    : null;

  function show(target: Element) {
    target.setAttribute(shown, "");
    observer?.unobserve(target);
  }

  function showImmediately(target: Element) {
    target.removeAttribute(ready);
    show(target);
  }

  function register(targets: Iterable<Element>) {
    const pending: Element[] = [];
    const visible: Element[] = [];
    for (const target of targets) {
      if (target.hasAttribute(shown) || !root.contains(target)) continue;
      // Read the CSS fallback before disabling it for this element.
      if (!observer || preference.matches ||
          getComputedStyle(target).getPropertyValue("--reveal-opacity") !== "0") {
        visible.push(target);
      } else {
        pending.push(target);
      }
    }
    visible.forEach(showImmediately);
    for (const target of pending) {
      target.setAttribute(ready, "");
      observer?.observe(target);
    }
  }

  const changes = new MutationObserver((records) => {
    const removed = new Set<Element>();
    const added = new Set<Element>();
    for (const { addedNodes, removedNodes } of records) {
      collectReveals(removedNodes, removed);
      collectReveals(addedNodes, added);
    }
    for (const target of removed) {
      if (!root.contains(target)) observer?.unobserve(target);
    }
    register(added);
  });

  const onFocus = ({ target }: FocusEvent) => {
    if (!(target instanceof Element) || !target.matches(":focus-visible")) return;
    for (let node = target.closest(reveal); node && root.contains(node);
      node = node.parentElement?.closest(reveal) ?? null) {
      showImmediately(node);
    }
  };

  const onPreferenceChange = () => {
    if (preference.matches) root.querySelectorAll(reveal).forEach(showImmediately);
  };

  register(root.querySelectorAll(reveal));
  changes.observe(root, { childList: true, subtree: true });
  root.addEventListener("focusin", onFocus);
  preference.addEventListener("change", onPreferenceChange);
  return () => {
    changes.disconnect();
    observer?.disconnect();
    root.querySelectorAll(`[${ready}]`).forEach((target) => target.removeAttribute(ready));
    root.removeEventListener("focusin", onFocus);
    preference.removeEventListener("change", onPreferenceChange);
  };
}
