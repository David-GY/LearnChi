import "@testing-library/jest-dom";

Object.defineProperty(window, "requestAnimationFrame", { value: (callback: FrameRequestCallback) => { callback(0); return 0; } });
Element.prototype.scrollIntoView = jest.fn();
