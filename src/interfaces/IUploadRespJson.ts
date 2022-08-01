export interface UploadRespJson {
  dir?: boolean;
  iv?: Uint8Array;
  key?: CryptoKey;
	cid: string,
	dataId: string
}
