export default interface IRnsItem {
  name: string;
  expires: string;
  value: string;
  data: string;
  subdomains: IRnsItem[];
  tld: string;
  locked: string;
}
