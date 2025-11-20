import type { Preview } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import "../src/index.css";
import { themes } from "storybook/theming";
import {
    RouterProvider,
    createMemoryHistory,
    createRootRoute,
    createRouter,
} from "@tanstack/react-router";
import React from "react";
import { DocsContainer } from "@storybook/addon-docs/blocks";

const preview: Preview = {
    parameters: {
        actions: { argTypesRegex: "^on[A-Z].*" },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        // change the theme to see light color 
        docs: {
            theme: themes.dark,
        },
        // docs: {
        //     container: (props: any) => {
        //         const el = document.querySelector("html");
        //         const theme =
        //             props?.context.store.userGlobals.globals.theme === "dark"
        //                 ? themes.dark
        //                 : themes.light;
        //         el!.dataset["theme"] =
        //             props?.context.store.userGlobals.globals.theme;
        //         const newProps = { ...props, theme };
        //         return React.createElement(DocsContainer, newProps);
        //     },
        // },
    },
    decorators: [
        withThemeByClassName({
            themes: {
                light: "light",
                dark: "dark",
                blue: "blue",
                royal: "royal",
                emerald: "emerald",
            },
            defaultTheme: "light",
            parentSelector: "html",
        }),
        (Story) => {
            const rootRoute = createRootRoute({
                component: () => <Story />,
            });

            const router = createRouter({
                history: createMemoryHistory(),
                routeTree: rootRoute,
            });

            return <RouterProvider router={router} />;
        },
    ],
};

export default preview;
