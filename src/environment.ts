export const playground = import.meta.env.MODE === 'playground'
export const repository = 'https://github.com/SakuraChiyo0v0/sculta-studio'
export const localBridge =
  !playground && location.hostname === '127.0.0.1' && location.protocol === 'http:'
