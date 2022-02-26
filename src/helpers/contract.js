import { createContract } from "@stakeordie/griptape.js";
export function genContract(name, contract) {
    return createContract({
        id: name,
        at: contract,
        definition: {
            queries: {
                get_contents: (ctx, vk, filePath) => {
                    return { get_contents: { behalf: ctx.address, key: vk, path: filePath } };
                },
                get_node_list_size() {
                    const handleMsg = { get_node_list_size: {} };
                    return { handleMsg };
                },
                get_node_list(ctx, num) {
                    const handleMsg = { get_node_list: { size: num } };
                    return { handleMsg };
                },
            },
            messages: {
                init_address() {
                    const handleMsg = { init_address: { contents: '' } };
                    return { handleMsg };
                },
                create(ctx, details) {
                    const handleMsg = { create: details };
                    return { handleMsg };
                },
                create_multi(ctx, details) {
                    const handleMsg = { create_multi: details };
                    return { handleMsg };
                },
                remove(ctx, details) {
                    const handleMsg = { remove: details };
                    return { handleMsg };
                },
                move(ctx, details) {
                    const handleMsg = { move: details };
                    return { handleMsg };
                },
                create_viewing_key(ctx) {
                    const handleMsg = { create_viewing_key: { entropy: ctx.entropy, padding: ctx.padding, behalf: ctx.address } };
                    return { handleMsg };
                },
                allow_read(ctx, details) {
                    const handleMsg = { allow_read: details };
                    return { handleMsg };
                },
                disallow_read(ctx, details) {
                    const handleMsg = { disallow_read: details };
                    return { handleMsg };
                },
                reset_read(ctx, details) {
                    const handleMsg = { reset_read: details };
                    return { handleMsg };
                },
                allow_write(ctx, details) {
                    const handleMsg = { allow_write: details };
                    return { handleMsg };
                },
                disallow_write(ctx, details) {
                    const handleMsg = { disallow_write: details };
                    return { handleMsg };
                },
                reset_write(ctx, details) {
                    const handleMsg = { reset_write: details };
                    return { handleMsg };
                },
            },
        },
    });
}
//# sourceMappingURL=contract.js.map