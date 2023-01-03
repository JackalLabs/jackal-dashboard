export default interface IUploadRespJson {
  dir?: boolean;
  iv?: Uint8Array;
  key?: Uint8Array;
	cid: string,
	dataId: string
}
