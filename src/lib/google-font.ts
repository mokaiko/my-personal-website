/**
 * Downloads a Google Font subset containing only `text`, for next/og ImageResponse
 * (which needs TTF/OTF data and has no built-in CJK glyphs). Runs at build time.
 */
export async function loadGoogleFont(
  family: string,
  weight: 400 | 700,
  text: string,
): Promise<ArrayBuffer> {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family,
  )}:wght@${weight}&text=${encodeURIComponent(text)}`;
  // Without a browser User-Agent, Google Fonts serves TrueType instead of WOFF2.
  const css = await (await fetch(url)).text();
  const src = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(
    css,
  )?.[1];
  if (!src)
    throw new Error(`Font ${family} ${weight} not found in Google Fonts CSS`);

  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(
      `Font ${family} ${weight} download failed: ${response.status}`,
    );
  }
  return response.arrayBuffer();
}
