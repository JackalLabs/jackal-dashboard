import { UploadRespJson } from '@/interfaces/IUploadRespJson'

export interface UploadResp {
	ok: boolean,
	statusText: string,
	json: UploadRespJson,
	name: string
}
