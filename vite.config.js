const pagesUrl = 'https://koh253018-spec.github.io/koh253018/';
const hostedUrl = 'https://gongbu-chaekjang.baze.cloud/';

export default {
  base: './',
  server: { allowedHosts: true },
  plugins: [{
    name: 'hosted-share-preview',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(`${pagesUrl}public/og.png`, `${hostedUrl}og.png`).replace(pagesUrl, hostedUrl);
    },
  }],
};
