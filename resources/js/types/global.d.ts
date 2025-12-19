import type { route as routeFn } from '@tofandel/ziggy-js';

declare global {
    const route: typeof routeFn;
}
