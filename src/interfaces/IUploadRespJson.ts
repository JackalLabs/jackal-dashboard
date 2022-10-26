export interface UploadRespJson {
  dir?: boolean;
  iv?: Uint8Array;
  key?: Uint8Array;
	cid: string,
	dataId: string
}
