
import {
  List$Empty,
  List$NonEmpty,
  List$isEmpty,
  List$NonEmpty$first,
  List$NonEmpty$rest,
} from "./gleam.mjs";

const LIBRARY_KEY = "animator-drawings";
const SELECTED_KEY = "animator-selected";

export function loadLibrary() {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (raw === null) return List$Empty();

    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return List$Empty();

    const valid = data.filter(
      (pair) =>
        Array.isArray(pair) &&
        pair.length === 2 &&
        typeof pair[0] === "string" &&
        typeof pair[1] === "string"
    );

    return valid.reduceRight(
      (rest, pair) => List$NonEmpty(pair, rest),
      List$Empty()
    );
  } catch {
    return List$Empty();
  }
}

export function saveLibrary(drawings) {
  try {
    const array = [];
    let current = drawings;

    while (!List$isEmpty(current)) {
      array.push(List$NonEmpty$first(current));
      current = List$NonEmpty$rest(current);
    }

    localStorage.setItem(
      LIBRARY_KEY,
      JSON.stringify(array)
    );
  } catch (error) {
    console.error("Failed to save drawings:", error);
  }
}

export function loadSelected() {
  try {
    return localStorage.getItem(SELECTED_KEY) || "";
  } catch {
    return "";
  }
}

export function saveSelected(name) {
  try {
    localStorage.setItem(SELECTED_KEY, name);
  } catch (error) {
    console.error("Failed to save selected drawing:", error);
  }
}
