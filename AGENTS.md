# LiteChart

SportWatch codelab for the built-in `chart` component. A swiper with two views: a line chart with an "Add data" button that appends a random value, and a bar chart with three data series. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `entry/src/main/config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, FA model). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | HarmonyOS 5.1.1(19) target, 4.0.0(10) compatible (`build-profile.json5`) |
| System modules | None; only the built-in `swiper` and `chart` components |
| Permissions | None |
| Devices | Listed as supported in the README: Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | Bundle name, device type, ability, page list |
| `entry/src/main/js/MainAbility/pages/index/index.hml` | Swiper with the line and bar charts (inline styles) |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Chart options, datasets, `addLineData()` |

## How the charts work

- Both charts bind `options` and `datasets`: `lineOps`/`lineData` and `barOps`/`barData`.
- New line values go in through `this.$refs.linechart.append({ serial, data })`, where `serial` is the dataset index. `lineData` itself is not updated.
- The value range is 0 to 100 (`yAxis`) and the line chart has room for 20 points (`xAxis.max`).
- `series.lineStyle`, `headPoint` and `loop` style the line, its newest point and the gap when it wraps around.
- This is the `chart` component, not Canvas.

## Build and run

1. Open the repository root in DevEco Studio 5.1.1 or later and let it sync.
2. Signing: `signingConfigs` in `build-profile.json5` is empty. Set it up under File > Project Structure > Signing Configs before installing on a watch.
3. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools.
4. Uses sample data only: Previewer, emulator or SportWatch. Setup: [Previewer and emulator](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#4-previewer-and-emulator), [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).

## Conventions

- Lite JS only: `@system.*` modules and HML components, no `@kit.*` imports, no ArkUI components.
- Write "SportWatch" in this repo, not "Lite Wearable". Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", never "HarmonyOS NEXT" or "Harmony OS".
- The first line of text in `README.md` is the catalog index note; keep it first. README titles use "How To ..." with every word capitalized.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
