import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { App, Card, Btn } from './index.tsx';
const Example = () => {
    let [i, setI] = useState(0);
    return _jsx(App, { children: _jsxs(Card, { children: [_jsx("h1", { children: "b44ui" }), _jsxs(Btn, { onClick: () => setI(i + 1), children: ["clicks: ", i] })] }) });
};
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")).render(_jsx(Example, {}));
