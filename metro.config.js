const { getDefaultConfig } = require("expo/metro-config"); // For Expo
// const { getDefaultConfig } = require("metro-config"); // For React Native CLI

module.exports = (async () => {
    const config = await getDefaultConfig(__dirname);

    config.transformer = {
        ...config.transformer,
        babelTransformerPath: require.resolve("react-native-svg-transformer"),
    };

    config.resolver = {
        ...config.resolver,
        assetExts: config.resolver.assetExts.filter((ext) => ext !== "svg"),
        sourceExts: [...config.resolver.sourceExts, "svg"],
    };

    return config;
})();
