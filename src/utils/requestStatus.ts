import { StatusEnum } from "@/types";
import { COLORS } from "@/theme";
export const statusOptions = [
  { label: StatusEnum.outOfRange, value: StatusEnum.outOfRange },
  { label: StatusEnum.confirmed, value: StatusEnum.confirmed },
  { label: StatusEnum.collected, value: StatusEnum.collected },
  { label: StatusEnum.inProgress, value: StatusEnum.inProgress },
  { label: StatusEnum.ready, value: StatusEnum.ready },
  { label: StatusEnum.onDelivery, value: StatusEnum.onDelivery },
  { label: StatusEnum.delivered, value: StatusEnum.delivered },
];
export const getStatusColor = (status: StatusEnum) => {
  const statusColors: Record<StatusEnum, string> = {
    [StatusEnum.outOfRange]: COLORS.error,
    [StatusEnum.pending]: "#eaae30",
    [StatusEnum.confirmed]: COLORS.gray,
    [StatusEnum.collected]: COLORS.gray,
    [StatusEnum.inProgress]: "#eaae30",
    [StatusEnum.ready]: "#51f158",
    [StatusEnum.onDelivery]: "#51f158",
    [StatusEnum.delivered]: "#00b51c",
    [StatusEnum.cancelled]: COLORS.gray,
  };
  return statusColors[status];
};
export const getStatusIcon = (status: StatusEnum) => {
  const statusIcons: Record<StatusEnum, string> = {
    [StatusEnum.pending]: "hourglass-outline",
    [StatusEnum.outOfRange]: "close-circle-outline",
    [StatusEnum.confirmed]: "thumbs-up-sharp",
    [StatusEnum.collected]: "checkmark-circle",
    [StatusEnum.inProgress]: "timer-outline",
    [StatusEnum.ready]: "checkmark-circle",
    [StatusEnum.onDelivery]: "send-outline",
    [StatusEnum.delivered]: "checkmark-circle",
    [StatusEnum.cancelled]: "close-circle-outline",
  };
  return statusIcons[status];
};

export const getStatusString = (status: StatusEnum) => {
  const statusString: Record<StatusEnum, string> = {
    [StatusEnum.pending]: "pending",
    [StatusEnum.outOfRange]: "out_of_range",
    [StatusEnum.confirmed]: "confirmed",
    [StatusEnum.collected]: "collected",
    [StatusEnum.inProgress]: "in_progress",
    [StatusEnum.ready]: "ready",
    [StatusEnum.onDelivery]: "on_delivery",
    [StatusEnum.delivered]: "delivered",
    [StatusEnum.cancelled]: "cancelled",
  };
  return statusString[status];
};
