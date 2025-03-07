import {
  faCreditCard,
  faMoneyBillTransfer,
} from "@fortawesome/free-solid-svg-icons";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export const getTransactionIcon = (
  type: "Credit" | "Payment"
): IconDefinition => {
  if (type === "Credit") {
    return faCreditCard;
  }
  return faMoneyBillTransfer;
};

export default getTransactionIcon;
