// Jest resolves packages with "require" export conditions.
// Some ESM-only dependencies, such as conventional-commits-parser 6,
// export only an "import" condition, so retry with it when the default
// resolution fails.
module.exports = (request, options) => {
  try {
    return options.defaultResolver(request, options);
  } catch {
    return options.defaultResolver(request, {
      ...options,
      conditions: ['import', 'node', 'default'],
    });
  }
};
