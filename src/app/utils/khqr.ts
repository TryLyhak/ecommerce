// Reads the details a banking app will show from a KHQR text (an EMV QR code).
//
// A KHQR text is a list of fields, each written as:  TAG (2 digits) + LENGTH (2 digits) + VALUE
// e.g. "5303840" = tag 53, length 03, value "840".  We only need three top-level tags:
//   59 = merchant name,  54 = amount,  53 = currency (840 = USD, 116 = KHR)
//
// This is ONLY for display. The server decides whether a payment is paid.

export type KhqrCurrency = 'USD' | 'KHR';

export interface KhqrDetails {
  merchantName: string | null;
  amount: number | null;
  currency: KhqrCurrency | null;
}

// ISO 4217 numeric codes used by KHQR
const CURRENCIES: Record<string, KhqrCurrency> = { '840': 'USD', '116': 'KHR' };

// Splits the text into its top-level fields. Stops quietly at the first broken field.
function readFields(text: string): Map<string, string> {
  const fields = new Map<string, string>();
  let position = 0;

  while (position + 4 <= text.length) {
    const tag = text.slice(position, position + 2);
    const lengthText = text.slice(position + 2, position + 4);

    // Both must be digits, and the value must fit inside the text
    if (!/^\d{2}$/.test(tag) || !/^\d{2}$/.test(lengthText)) {
      break;
    }
    const length = Number(lengthText);
    const valueEnd = position + 4 + length;
    if (valueEnd > text.length) {
      break;
    }

    fields.set(tag, text.slice(position + 4, valueEnd));
    position = valueEnd;
  }

  return fields;
}

// Never throws: anything missing or broken comes back as null
export function parseKhqr(text: string | null | undefined): KhqrDetails {
  const fields = readFields(text ?? '');

  const name = fields.get('59')?.trim() ?? '';
  const amountText = fields.get('54') ?? '';
  const amount = /^\d+(\.\d+)?$/.test(amountText) ? Number(amountText) : null;

  return {
    merchantName: name !== '' ? name : null,
    amount,
    currency: CURRENCIES[fields.get('53') ?? ''] ?? null,
  };
}

// "11.50" for USD, "45,000" for KHR (KHQR uses no decimals for riel)
export function formatKhqrAmount(amount: number, currency: KhqrCurrency): string {
  const decimals = currency === 'KHR' ? 0 : 2;

  return amount.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
