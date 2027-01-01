import type { LeaderProfile } from "./leaders";

/** Starting values for a new database. After that they are edited in Admin > Settings. */
export const DEFAULT_LOCATION = {
  address: "Mils Area-1, Janakpurdham",
  googleMapsUrl: "https://www.google.com/maps?cid=12905055290176326640",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d296.0267095430629!2d85.93110184953959!3d26.735187429754735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec3f0687063d69%3A0xb317f76999bc4bf0!2sSharma%20Aluminum%20%26%20Glass%20Workshop!5e1!3m2!1sen!2snp!4v1798733666568!5m2!1sen!2snp",
};

/** A number customers can call. The name is blank unless the number belongs to a co-founder. */
export interface BusinessContact {
  name: string;
  nameNe: string;
  phone: string;
  whatsapp: string;
}

/** Compares numbers whether or not they were typed with the country code. */
const localDigits = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/**
 * The numbers shown as business contacts: the ones typed in Admin > Settings (separated by
 * commas, slashes or new lines), or each co-founder's own number when that field is blank.
 */
export function getBusinessContacts(
  typedPhones: string,
  leaders: LeaderProfile[]
): BusinessContact[] {
  const founders = leaders
    .filter((leader) => localDigits(leader.phone))
    .map(({ name, nameNe, phone, whatsapp }) => ({ name, nameNe, phone, whatsapp }));

  const typed = typedPhones
    .split(/[,;/\n]+/)
    .map((phone) => phone.trim())
    .filter(localDigits);
  if (typed.length === 0) return founders;

  return typed.map((phone) => {
    const owner = founders.find((founder) => localDigits(founder.phone) === localDigits(phone));
    return { name: "", nameNe: "", whatsapp: "", ...owner, phone };
  });
}
