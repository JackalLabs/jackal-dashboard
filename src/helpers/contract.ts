// import { Context, ContractDefinition, createContract } from '@stakeordie/griptape.js'
// import { IPFSCreate, IPFSMove, IPFSMultiCreate, IPFSRemoveReset, IPFSSetPermission } from '@/interfaces/IIPFS'
//
// export function genContract (name: string, contract: string): ContractDefinition {
//   return createContract({
//     id: name,
//     at: contract,
//     definition: {
//       queries: {
//         get_contents (ctx: Context, vk: string, filePath: string) {
//           const m = { get_contents: { behalf: ctx.address, key: vk, path: filePath } }
//           return m
//         },
//         get_messages (ctx: Context, vk: string) {
//           return { get_messages: { behalf: ctx.address, key: vk } }
//         },
//         get_node_list_size () {
//           return { get_node_list_size: {} }
//         },
//         get_node_list (ctx: Context, num: number) {
//           return { get_node_list: { size: num } }
//         },
//         you_up_bro (ctx: Context) {
//           return { you_up_bro: { address: ctx.address } }
//         }
//       },
//       messages: {
//         init_address (ctx: Context) {
//           // const handleMsg = { init_address: { contents_list: folders, path_list: paths, entropy: ctx.entropy } }
//           const handleMsg = { init_address: { contents_list: [''], path_list: [], entropy: ctx.entropy } }
//           return { handleMsg }
//         },
//         forget_me () {
//           const handleMsg = { forget_me: {} }
//           return { handleMsg }
//         },
//         create (ctx: Context, details: IPFSCreate) {
//           const handleMsg = { create: details }
//           return { handleMsg }
//         },
//         create_multi (ctx: Context, details: IPFSMultiCreate) {
//           const handleMsg = { create_multi: details }
//           return { handleMsg }
//         },
//         remove (ctx: Context, details: IPFSRemoveReset) {
//           const handleMsg = { remove: details }
//           return { handleMsg }
//         },
//         remove_multi (ctx: Context, details: string[]) {
//           const handleMsg = { remove_multi: { path_list: details } }
//           return { handleMsg }
//         },
//         move (ctx: Context, details: IPFSMove) {
//           const handleMsg = { move: details }
//           return { handleMsg }
//         },
//         create_viewing_key (ctx: Context) {
//           const handleMsg = { create_viewing_key: { entropy: ctx.entropy, padding: ctx.padding, behalf: ctx.address } }
//           return { handleMsg }
//         },
//         allow_read (ctx: Context, details: IPFSSetPermission) {
//           const handleMsg = { allow_read: details }
//           return { handleMsg }
//         },
//         disallow_read (ctx: Context, details: IPFSSetPermission) {
//           const handleMsg = { disallow_read: details }
//           return { handleMsg }
//         },
//         reset_read (ctx: Context, details: IPFSRemoveReset) {
//           const handleMsg = { reset_read: details }
//           return { handleMsg }
//         },
//         allow_write (ctx: Context, details: IPFSSetPermission) {
//           const handleMsg = { allow_write: details }
//           return { handleMsg }
//         },
//         disallow_write (ctx: Context, details: IPFSSetPermission) {
//           const handleMsg = { disallow_write: details }
//           return { handleMsg }
//         },
//         reset_write (ctx: Context, details: IPFSRemoveReset) {
//           const handleMsg = { reset_write: details }
//           return { handleMsg }
//         },
//         delete_all_messages () {
//           const handleMsg = { delete_all_messages: {} }
//           return { handleMsg }
//         }
//       }
//     }
//   })
// }
