import type IUploadRespJson from '@/interfaces/IUploadRespJson'

export default interface IUploadResp {
  ok: boolean
  statusText: string
  json: IUploadRespJson
  name: string
}
