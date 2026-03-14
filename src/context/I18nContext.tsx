import React, {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import {initI18n} from "@/i18n";

export default function I18nContext({children,splashScreen}: { children: React.ReactNode,splashScreen: React.ReactNode }) {
    const {lang} = useSelector((state: RootState) => state.lang);
    const [i18nReady, setI18nReady] = useState(false);

    useEffect(() => {
        initI18n(lang).then(() => setI18nReady(true));
    }, [lang]);

    if (!i18nReady) {
        return splashScreen;
    } // or a splash screen / loader
    return <>{children}</>;
}