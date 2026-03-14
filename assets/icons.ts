import {SvgProps} from "react-native-svg";
import Iron from '@/icons/svg/iron.svg';
import WashingDish from '@/icons/svg/washing-dish.svg';
import WashingMachine from '@/icons/svg/washing-machine.svg';
import PiCode from '@/icons/dev-logo.svg';
import React from "react";

const ICONS: Record<string, React.FC<SvgProps>> = {
    iron: Iron,
    "washing-dish": WashingDish,
    "washing-machine": WashingMachine,
    piCode: PiCode,
};

export default ICONS;