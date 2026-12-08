// @bun
// ../node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType?._zod?.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType?._zod?.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType?._zod?.optin ?? undefined);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
// ../node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
// ../node_modules/@hatch/space-sdk/dist/server-contract.js
var ACTION_BRAND = "@hatch/space-sdk/action/v1";
var LEGACY_ACTION_BRAND = Symbol.for("@hatch/space-sdk/action");
function createDefineAction() {
  return function defineAction(spec) {
    return {
      __brand: ACTION_BRAND,
      request: spec.request,
      response: spec.response,
      ...spec.description !== undefined ? { description: spec.description } : {},
      ...spec.privileged !== undefined ? { privileged: spec.privileged } : {},
      handler: spec.handler
    };
  };
}
// ../node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// ../node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// ../node_modules/drizzle-orm/column-builder.js
class ColumnBuilder {
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}

// ../node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// ../node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// ../node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// ../node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

// ../node_modules/drizzle-orm/version.js
var version2 = "0.45.2";

// ../node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version2);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// ../node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// ../node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}

// ../node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// ../node_modules/drizzle-orm/utils.js
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// ../node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};

// ../node_modules/drizzle-orm/sql/expressions/select.js
function desc(column) {
  return sql`${column} desc`;
}

// ../node_modules/@hatch/space-sdk/dist/saved_product_lists.js
var SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE = "saved_product_lists_owner_only";
var SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND = "@hatch/space-sdk/SavedProductListsUnavailableError/v1";

class SavedProductListsUnavailableError extends Error {
  __brand = SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  code = SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE;
  constructor(message = "Live saved products are available only to the Space owner", options) {
    super(message, options);
    this.name = "SavedProductListsUnavailableError";
  }
  static is(value) {
    if (value instanceof SavedProductListsUnavailableError)
      return true;
    return typeof value === "object" && value !== null && value.__brand === SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  }
}
var CHECKED_FIELDS = ["name", "price", "sale_price", "currency"];
function sameSave(a, b) {
  return a.product.citation_id !== undefined && a.product.citation_id === b.product.citation_id && a.product.url === b.product.url && a.savedAt !== null && a.savedAt === b.savedAt;
}
function mergeSavedProductListsCache(previous, next) {
  if (!previous)
    return next;
  return {
    lists: next.lists.map((list) => {
      const earlier = previous.lists.find((candidate) => candidate.list === list.list);
      if (!earlier)
        return list;
      return {
        ...list,
        items: list.items.map((item) => {
          if (item.product.type !== "catalog" || item.price !== "saved" && item.price !== "refreshing") {
            return item;
          }
          const checked = earlier.items.find((candidate) => (candidate.price === "current" || candidate.price === "cached") && sameSave(candidate, item));
          if (!checked)
            return item;
          const product = { ...item.product };
          for (const field of CHECKED_FIELDS) {
            if (checked.product[field] === undefined)
              delete product[field];
            else
              product[field] = checked.product[field];
          }
          return { ...item, product, price: "cached" };
        })
      };
    })
  };
}

// ../node_modules/@hatch/space-sdk/dist/saved_products_action.js
var MAX_LISTS = 20;
var MAX_LIST_NAME_BYTES = 256;
var CACHE_TABLE = "hatch_saved_products";
var IMAGE_KEY = /^saved-products\/[0-9a-f]{64}\.img$/;
var IMAGE_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
var MAX_COMMIT_ATTEMPTS = 5;
var displayMessage = string2().refine((message) => message.trim().length > 0);
var savedProductsMessagesSchema = object({
  currentPrice: displayMessage,
  lastCheckedPrice: displayMessage,
  savedPrice: displayMessage,
  snapshotNotice: displayMessage,
  unavailableNotice: displayMessage,
  ownerSharedCopyNotice: displayMessage
});
var ENGLISH_MESSAGES = {
  currentPrice: "Current price",
  lastCheckedPrice: "Last checked price",
  savedPrice: "Saved price",
  snapshotNotice: "These are the saved products from the owner's last visit; prices may have changed since.",
  unavailableNotice: "Saved products aren't available in this copy.",
  ownerSharedCopyNotice: "This is your shared copy. Open the original Space in Muse to see live saved products."
};
var SAVED_PRODUCTS_REQUEST_SCHEMA = object({}).strict();
var PRODUCT_SCHEMA = object({
  type: _enum(["catalog", "marketplace", "browser"]),
  url: string2(),
  name: string2(),
  image_url: string2().nullable().optional(),
  citation_id: string2().optional(),
  product_id: string2().optional(),
  provider: string2().optional(),
  retailer_name: string2().optional(),
  brand: string2().optional(),
  price: string2().optional(),
  sale_price: string2().optional(),
  currency: string2().optional()
}).catchall(json());
var SAVED_PRODUCTS_RESPONSE_SCHEMA = object({
  lists: array(object({
    list: string2(),
    missing: boolean2(),
    items: array(object({
      product: PRODUCT_SCHEMA,
      image: string2().nullable(),
      priceLabel: string2().nullable()
    }))
  })),
  snapshotAt: string2().nullable(),
  notice: string2().nullable()
});
function savedProductsActionFor() {
  const defineAction = createDefineAction();
  return function savedProductsAction(options) {
    const configured = options?.messages;
    const messages = configured === "en" ? ENGLISH_MESSAGES : authoredMessages(configured);
    const selection = selectionOf(options);
    return defineAction({
      request: SAVED_PRODUCTS_REQUEST_SCHEMA,
      response: SAVED_PRODUCTS_RESPONSE_SCHEMA,
      description: "Returns the owner's saved product lists for this page: live for the owner, and the owner's last saved copy for anyone else.",
      handler: (ctx) => readSavedProducts(ctx, selection, messages)
    });
  };
}
function authoredMessages(configured) {
  const result = savedProductsMessagesSchema.safeParse(configured);
  if (!result.success) {
    throw new TypeError(`savedProductsAction requires messages: "en" for an English Space or all six display messages in the Space's language`);
  }
  return result.data;
}
function selectionOf(options) {
  if (options.lists === undefined)
    return { key: "declared", lists: [] };
  const lists = [...options.lists];
  if (lists.length === 0 || lists.length > MAX_LISTS) {
    throw new TypeError("savedProductsAction takes 1 to 20 list names");
  }
  const encoder = new TextEncoder;
  for (const name of lists) {
    if (typeof name !== "string" || name.length === 0 || encoder.encode(name).length > MAX_LIST_NAME_BYTES) {
      throw new TypeError("savedProductsAction takes list names of 1 to 256 UTF-8 bytes");
    }
  }
  if (new Set(lists).size !== lists.length) {
    throw new TypeError("savedProductsAction takes unique list names");
  }
  return { key: `lists:${JSON.stringify(lists)}`, lists };
}
async function readSavedProducts(ctx, selection, messages) {
  const startedMs = Date.now();
  let live;
  try {
    live = await ctx.tool.saved_product_lists(selection.lists);
  } catch (error) {
    if (!SavedProductListsUnavailableError.is(error))
      throw error;
    return savedCopy(ctx, selection, messages);
  }
  const lists = await commitLiveRead(ctx, selection, live, startedMs);
  return {
    lists: await publicLists(ctx, lists, { live: true, messages }),
    snapshotAt: null,
    notice: null
  };
}
async function savedCopy(ctx, selection, messages) {
  const ownerCopy = ctx.viewer?.source === "cloudflare" && ctx.viewer.isOwner === true;
  const unavailable = { lists: [], snapshotAt: null, notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.unavailableNotice };
  const declared = ctx.savedProductLists;
  const names = selection.lists.length === 0 ? declared : selection.lists;
  if (declared === undefined || names === undefined || names.some((name) => !declared.includes(name))) {
    return unavailable;
  }
  const db = ctx.db();
  const row = await cacheTableExists(db) ? await readRow(db, selection) : null;
  if (row === null)
    return unavailable;
  const saved = new Map(row.lists.lists.map((list) => [list.list, list]));
  const lists = names.flatMap((name) => saved.get(name) ?? []);
  if (lists.length === 0)
    return unavailable;
  return {
    lists: await publicLists(ctx, { lists }, { live: false, messages }),
    snapshotAt: row.readAt,
    notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.snapshotNotice
  };
}
async function commitLiveRead(ctx, selection, live, startedMs) {
  const db = ctx.db();
  await db.run(sql`CREATE TABLE IF NOT EXISTS hatch_saved_products (
      selection TEXT PRIMARY KEY NOT NULL,
      revision INTEGER NOT NULL,
      started_ms INTEGER NOT NULL,
      read_at TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      lists TEXT NOT NULL
    )`);
  const readAt = new Date().toISOString();
  const fresh = withoutPhotoUrls(live);
  for (let attempt = 0;attempt < MAX_COMMIT_ATTEMPTS; attempt += 1) {
    const row = await readRow(db, selection);
    if (row !== null && row.startedMs > startedMs)
      return row.lists;
    const merged = mergeSavedProductListsCache(row?.lists, fresh);
    const fingerprint = await fingerprintOf(merged);
    const body = JSON.stringify(merged);
    const committed = row === null ? await db.all(sql`INSERT INTO hatch_saved_products (selection, revision, started_ms, read_at, fingerprint, lists)
              VALUES (${selection.key}, 1, ${startedMs}, ${readAt}, ${fingerprint}, ${body})
              ON CONFLICT(selection) DO NOTHING RETURNING revision`) : await db.all(sql`UPDATE hatch_saved_products
              SET revision = revision + 1, started_ms = ${startedMs}, read_at = ${readAt},
                fingerprint = ${fingerprint}, lists = ${body}
              WHERE selection = ${selection.key} AND revision = ${row.revision} RETURNING revision`);
    if (committed.length === 0)
      continue;
    if (row?.fingerprint !== fingerprint)
      ctx.invalidateQueries();
    return merged;
  }
  throw new Error("the saved products cache kept changing during this read; try again");
}
async function cacheTableExists(db) {
  const rows = await db.all(sql`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${CACHE_TABLE}`);
  return rows.length > 0;
}
var STORED_ITEM = object({
  product: PRODUCT_SCHEMA,
  image: _null3(),
  imageKey: string2().regex(IMAGE_KEY).nullable(),
  imageVersion: string2().min(1).nullable(),
  savedAt: string2().nullable(),
  price: _enum(["current", "saved", "refreshing", "cached"])
});
var STORED_LISTS = object({
  lists: array(object({ list: string2(), missing: boolean2(), items: array(STORED_ITEM) }))
});
var STORED_ROW = object({
  revision: number2().int(),
  started_ms: number2().int(),
  read_at: string2(),
  fingerprint: string2(),
  lists: string2()
});
async function readRow(db, selection) {
  const rows = await db.all(sql`SELECT revision, started_ms, read_at, fingerprint, lists FROM hatch_saved_products
      WHERE selection = ${selection.key}`);
  if (rows.length === 0)
    return null;
  const row = STORED_ROW.safeParse(rows[0]);
  let lists;
  try {
    lists = row.success ? JSON.parse(row.data.lists) : undefined;
  } catch {
    lists = undefined;
  }
  const parsed = STORED_LISTS.safeParse(lists);
  if (!row.success || !parsed.success) {
    throw new Error("the saved products cache in this Space's database is unreadable");
  }
  return {
    revision: row.data.revision,
    startedMs: row.data.started_ms,
    readAt: row.data.read_at,
    fingerprint: row.data.fingerprint,
    lists: parsed.data
  };
}
function withoutPhotoUrls(lists) {
  return {
    lists: lists.lists.map((list) => ({
      ...list,
      items: list.items.map((item) => ({ ...item, image: null }))
    }))
  };
}
async function fingerprintOf(lists) {
  const shown = lists.lists.map((list) => ({
    list: list.list,
    missing: list.missing,
    items: list.items.map((item) => {
      const { image_url: _expiring, ...product } = item.product;
      return {
        product,
        imageKey: item.imageKey,
        imageVersion: item.imageVersion,
        savedAt: item.savedAt,
        price: item.price === "current" || item.price === "cached" ? "checked" : "saved"
      };
    })
  }));
  const bytes = new TextEncoder().encode(canonicalJson(shown));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function canonicalJson(value) {
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).filter(([, field]) => field !== undefined).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    return `{${entries.map(([key, field]) => `${JSON.stringify(key)}:${canonicalJson(field)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}
async function publicLists(ctx, lists, { live, messages }) {
  const photos = new Map;
  const photo = (item) => {
    const { imageKey: key, imageVersion: version } = item;
    if (key === null || version === null)
      return Promise.resolve(null);
    const cacheKey = `${key}
${version}`;
    let url = photos.get(cacheKey);
    if (url === undefined) {
      url = live ? versionedUrl(ctx, key, version) : storedPhotoUrl(ctx, key);
      photos.set(cacheKey, url);
    }
    return url;
  };
  return Promise.all(lists.lists.map(async (list) => ({
    list: list.list,
    missing: list.missing,
    items: await Promise.all(list.items.map(async (item) => ({
      product: item.product,
      image: await photo(item),
      priceLabel: priceLabel(item, live, messages)
    })))
  })));
}
async function storedPhotoUrl(ctx, key) {
  const stored = await ctx.blobs.head(key);
  if (stored === null || stored.key !== key || !IMAGE_CONTENT_TYPES.has(stored.contentType) || stored.size <= 0 || stored.etag.length === 0) {
    return null;
  }
  return versionedUrl(ctx, key, stored.etag);
}
async function versionedUrl(ctx, key, version) {
  const url = await ctx.blobs.getUrl(key);
  const hash = url.indexOf("#");
  const [base, fragment] = hash === -1 ? [url, ""] : [url.slice(0, hash), url.slice(hash)];
  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}${fragment}`;
}
function priceLabel(item, live, messages) {
  const { price, sale_price: sale } = item.product;
  if (!price && !sale)
    return null;
  switch (item.price) {
    case "current":
      return live ? messages.currentPrice : messages.lastCheckedPrice;
    case "cached":
      return messages.lastCheckedPrice;
    case "saved":
    case "refreshing":
      return messages.savedPrice;
  }
}

// ../node_modules/@hatch/space-sdk/dist/index.js
var defineAction = createDefineAction();
var savedProductsAction = savedProductsActionFor();

// ../node_modules/drizzle-orm/sqlite-core/foreign-keys.js
class ForeignKeyBuilder {
  static [entityKind] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}

// ../node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// ../node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// ../node_modules/drizzle-orm/sqlite-core/columns/blob.js
class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/custom.js
class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn {
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

// ../node_modules/drizzle-orm/sqlite-core/columns/integer.js
class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn {
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer2(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/numeric.js
class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn {
  static [entityKind] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/real.js
class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn {
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

// ../node_modules/drizzle-orm/sqlite-core/columns/text.js
class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn {
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn {
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/all.js
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer: integer2,
    numeric,
    real,
    text
  };
}

// ../node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};

// src/schema.ts
var packages = sqliteTable("packages", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  track: text("track", { enum: ["cpns", "snbt", "bundle"] }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: integer2("price").notNull().default(0),
  comparePrice: integer2("compare_price").notNull().default(0),
  isFree: integer2("is_free").notNull().default(0),
  active: integer2("active").notNull().default(1),
  sort: integer2("sort").notNull().default(0),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var participants = sqliteTable("participants", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  whatsapp: text("whatsapp").notNull().unique(),
  photoBlobKey: text("photo_blob_key"),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var participantSessions = sqliteTable("participant_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  participantId: integer2("participant_id").notNull(),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var orders = sqliteTable("orders", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  packageId: integer2("package_id").notNull(),
  packageSlug: text("package_slug").notNull(),
  packageTitle: text("package_title").notNull(),
  participantId: integer2("participant_id"),
  name: text("name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  price: integer2("price").notNull(),
  status: text("status", { enum: ["pending", "confirmed", "rejected"] }).notNull().default("pending"),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date),
  confirmedAt: integer2("confirmed_at", { mode: "timestamp_ms" })
});
var attempts = sqliteTable("attempts", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  packageId: integer2("package_id").notNull(),
  packageSlug: text("package_slug").notNull(),
  participantId: integer2("participant_id"),
  resultTokenHash: text("result_token_hash"),
  track: text("track").notNull(),
  name: text("name").notNull(),
  answersJson: text("answers_json").notNull().default("[]"),
  score: integer2("score").notNull().default(0),
  maxScore: integer2("max_score").notNull().default(0),
  correct: integer2("correct").notNull().default(0),
  wrong: integer2("wrong").notNull().default(0),
  blank: integer2("blank").notNull().default(0),
  subscoresJson: text("subscores_json").notNull().default("[]"),
  durationUsedSec: integer2("duration_used_sec").notNull().default(0),
  status: text("status", { enum: ["in_progress", "submitted"] }).notNull().default("in_progress"),
  startedAt: integer2("started_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date),
  submittedAt: integer2("submitted_at", { mode: "timestamp_ms" })
});
var settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull()
});

// src/questions-cpns-extra.ts
var pick2 = (items, index) => items[(index % items.length + items.length) % items.length];
function options(correct, pool, seed) {
  const distractors = [];
  for (let i = 0;distractors.length < 4 && i < pool.length * 2; i++) {
    const candidate = pick2(pool, seed + i * 3 + 1);
    if (candidate !== correct && !distractors.includes(candidate)) {
      distractors.push(candidate);
    }
  }
  return [correct, ...distractors];
}
function numOptions(correct, deltas, format = (n) => String(n)) {
  const values = [correct];
  for (const delta of deltas) {
    let value = correct + delta;
    if (value <= 0 || values.includes(value))
      value = correct + Math.abs(delta) + values.length;
    values.push(value);
  }
  return values.map(format);
}
var rp = (n) => `Rp${n.toLocaleString("id-ID")}`;
var SILA = [
  ["Pertama", "Ketuhanan Yang Maha Esa", "Bintang", "Beribadah sesuai agama dan menghormati pemeluk agama lain"],
  ["Kedua", "Kemanusiaan yang adil dan beradab", "Rantai", "Membantu korban bencana tanpa membedakan latar belakang"],
  ["Ketiga", "Persatuan Indonesia", "Pohon beringin", "Menjaga persatuan dan bangga menggunakan bahasa Indonesia"],
  ["Keempat", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan", "Kepala banteng", "Memilih ketua RT melalui musyawarah untuk mencapai mufakat"],
  ["Kelima", "Keadilan sosial bagi seluruh rakyat Indonesia", "Padi dan kapas", "Membantu tetangga yang kurang mampu dan hidup sederhana"]
];
var PASAL = [
  ["1 ayat (1)", "bentuk negara kesatuan yang berbentuk republik"],
  ["1 ayat (2)", "kedaulatan berada di tangan rakyat"],
  ["1 ayat (3)", "Indonesia adalah negara hukum"],
  ["2", "Majelis Permusyawaratan Rakyat (MPR)"],
  ["3", "kewenangan MPR mengubah dan menetapkan UUD"],
  ["4", "Presiden memegang kekuasaan pemerintahan"],
  ["5", "Presiden berhak mengajukan rancangan undang-undang kepada DPR"],
  ["6A", "pemilihan Presiden dan Wakil Presiden secara langsung"],
  ["7", "masa jabatan Presiden dan Wakil Presiden"],
  ["7C", "Presiden tidak dapat membubarkan DPR"],
  ["9", "sumpah Presiden dan Wakil Presiden"],
  ["11", "pernyataan perang, perdamaian, dan perjanjian dengan negara lain"],
  ["12", "keadaan bahaya"],
  ["14", "grasi, rehabilitasi, amnesti, dan abolisi"],
  ["15", "gelar, tanda jasa, dan tanda kehormatan"],
  ["17", "kementerian negara"],
  ["18", "pemerintahan daerah"],
  ["18B", "satuan pemerintahan daerah yang bersifat khusus atau istimewa"],
  ["19", "Dewan Perwakilan Rakyat (DPR)"],
  ["20A", "fungsi legislasi, anggaran, dan pengawasan DPR"],
  ["22", "peraturan pemerintah pengganti undang-undang"],
  ["22C", "Dewan Perwakilan Daerah (DPD)"],
  ["22E", "pemilihan umum"],
  ["23", "keuangan negara dan APBN"],
  ["23A", "pajak dan pungutan lain yang bersifat memaksa"],
  ["23B", "macam dan harga mata uang"],
  ["23E", "Badan Pemeriksa Keuangan (BPK)"],
  ["24", "kekuasaan kehakiman"],
  ["24A", "Mahkamah Agung (MA)"],
  ["24B", "Komisi Yudisial (KY)"],
  ["24C", "Mahkamah Konstitusi (MK)"],
  ["26", "warga negara dan penduduk"],
  ["27", "hak dan kewajiban warga negara"],
  ["28", "kemerdekaan berserikat, berkumpul, dan mengeluarkan pendapat"],
  ["28A", "hak untuk hidup dan mempertahankan kehidupan"],
  ["28E", "kebebasan memeluk agama dan beribadat"],
  ["28I", "hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun"],
  ["29", "negara berdasar atas Ketuhanan Yang Maha Esa"],
  ["30", "pertahanan dan keamanan negara"],
  ["31", "pendidikan"],
  ["32", "kebudayaan nasional Indonesia"],
  ["33", "perekonomian dan kesejahteraan sosial"],
  ["34", "fakir miskin dan anak terlantar dipelihara oleh negara"],
  ["35", "bendera negara Sang Merah Putih"],
  ["36", "bahasa negara ialah bahasa Indonesia"],
  ["36A", "lambang negara Garuda Pancasila"],
  ["36B", "lagu kebangsaan Indonesia Raya"],
  ["37", "perubahan Undang-Undang Dasar"]
];
var LEMBAGA = [
  ["MPR", "mengubah dan menetapkan Undang-Undang Dasar"],
  ["DPR", "membentuk undang-undang bersama Presiden serta mengawasi jalannya pemerintahan"],
  ["DPD", "mengajukan dan ikut membahas RUU yang berkaitan dengan otonomi daerah"],
  ["Presiden", "memegang kekuasaan pemerintahan menurut UUD 1945"],
  ["Mahkamah Agung", "mengadili pada tingkat kasasi dan menguji peraturan di bawah undang-undang"],
  ["Mahkamah Konstitusi", "menguji undang-undang terhadap UUD 1945"],
  ["Komisi Yudisial", "mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim"],
  ["BPK", "memeriksa pengelolaan dan tanggung jawab keuangan negara"],
  ["KPU", "menyelenggarakan pemilihan umum"],
  ["Bawaslu", "mengawasi penyelenggaraan pemilihan umum"],
  ["KPK", "memberantas tindak pidana korupsi"],
  ["Ombudsman", "mengawasi penyelenggaraan pelayanan publik"],
  ["Bank Indonesia", "menetapkan dan melaksanakan kebijakan moneter sebagai bank sentral"],
  ["OJK", "mengawasi kegiatan jasa keuangan"],
  ["Komnas HAM", "melakukan pengkajian, penelitian, dan perlindungan hak asasi manusia"],
  ["PPATK", "menganalisis transaksi keuangan untuk mencegah tindak pidana pencucian uang"]
];
var SEJARAH = [
  ["berdirinya Budi Utomo", "1908"],
  ["Sumpah Pemuda", "1928"],
  ["pidato lahirnya Pancasila oleh Soekarno", "1 Juni 1945"],
  ["Proklamasi Kemerdekaan Indonesia", "17 Agustus 1945"],
  ["sidang pertama PPKI yang mengesahkan UUD 1945", "18 Agustus 1945"],
  ["pertempuran Surabaya yang diperingati sebagai Hari Pahlawan", "10 November 1945"],
  ["Perjanjian Linggarjati", "1946"],
  ["Perjanjian Renville", "1948"],
  ["Konferensi Meja Bundar", "1949"],
  ["kembalinya Indonesia ke bentuk negara kesatuan NKRI", "17 Agustus 1950"],
  ["pemilihan umum pertama di Indonesia", "1955"],
  ["Dekrit Presiden yang kembali ke UUD 1945", "5 Juli 1959"],
  ["Surat Perintah Sebelas Maret (Supersemar)", "11 Maret 1966"],
  ["amandemen pertama UUD 1945", "1999"],
  ["pemilihan Presiden secara langsung untuk pertama kali", "2004"]
];
var TOKOH = [
  ["Soekarno", "proklamator dan Presiden pertama Republik Indonesia"],
  ["Mohammad Hatta", "proklamator dan Wakil Presiden pertama Republik Indonesia"],
  ["Ki Hajar Dewantara", "Bapak Pendidikan Nasional dan pendiri Taman Siswa"],
  ["R.A. Kartini", "pelopor emansipasi perempuan Indonesia"],
  ["Pangeran Diponegoro", "pemimpin Perang Jawa melawan Belanda"],
  ["Kapitan Pattimura", "pemimpin perlawanan rakyat Maluku melawan Belanda"],
  ["Cut Nyak Dien", "pahlawan perempuan dari Aceh"],
  ["Tuanku Imam Bonjol", "pemimpin Perang Padri di Sumatera Barat"],
  ["Sultan Hasanuddin", "raja Gowa yang melawan VOC di Makassar"],
  ["Dewi Sartika", "pelopor pendidikan bagi perempuan di Jawa Barat"],
  ["Wahidin Soedirohoesodo", "penggagas berdirinya Budi Utomo"],
  ["K.H. Ahmad Dahlan", "pendiri Muhammadiyah"],
  ["K.H. Hasyim Asy'ari", "pendiri Nahdlatul Ulama"],
  ["Jenderal Soedirman", "Panglima Besar Tentara Nasional Indonesia"],
  ["Bung Tomo", "penggerak semangat perlawanan rakyat Surabaya pada 1945"],
  ["Soepomo", "anggota BPUPKI yang menyampaikan gagasan dasar negara"]
];
var BUDAYA = [
  ["Rumah Gadang", "Minangkabau, Sumatera Barat"],
  ["Rumah Joglo", "Jawa"],
  ["Rumah Tongkonan", "Toraja, Sulawesi Selatan"],
  ["Rumah Honai", "Papua"],
  ["Rumah Lamin", "Kalimantan Timur"],
  ["Rumah Bolon", "Batak, Sumatera Utara"],
  ["Rumah Limas", "Palembang, Sumatera Selatan"],
  ["Tari Saman", "Aceh"],
  ["Tari Kecak", "Bali"],
  ["Tari Piring", "Minangkabau, Sumatera Barat"],
  ["Tari Jaipong", "Jawa Barat"],
  ["Reog", "Ponorogo, Jawa Timur"],
  ["Tari Caci", "Nusa Tenggara Timur"],
  ["Tari Yospan", "Papua"],
  ["Tari Maengket", "Sulawesi Utara"],
  ["Gending Sriwijaya", "Sumatera Selatan"]
];
var KONSEP = [
  ["Wawasan Nusantara menekankan Indonesia sebagai \u2026", "satu kesatuan wilayah, bangsa, dan negara", ["kumpulan daerah yang berdiri sendiri", "wilayah tanpa batas yang jelas", "negara federasi", "kesatuan budaya satu daerah"]],
  ["Bela negara bagi warga negara dapat diwujudkan dengan \u2026", "menjaga persatuan dan menaati hukum yang berlaku", ["hanya menjadi anggota TNI", "mengabaikan aturan daerah", "menolak semua kebijakan pemerintah", "memisahkan diri dari masyarakat"]],
  ["Sikap integritas seorang ASN ditunjukkan dengan \u2026", "menolak gratifikasi dan bekerja sesuai aturan", ["menerima hadiah dari pemohon layanan", "menggunakan jabatan untuk keluarga", "memalsukan laporan kegiatan", "mengutamakan kepentingan pribadi"]],
  ["Demokrasi Pancasila menekankan pengambilan keputusan melalui \u2026", "musyawarah untuk mencapai mufakat", ["keputusan satu orang tanpa diskusi", "pemaksaan kehendak mayoritas", "kekuatan fisik", "pengabaian pendapat minoritas"]],
  ["Otonomi daerah bertujuan untuk \u2026", "mempercepat pelayanan dan pembangunan sesuai kebutuhan daerah", ["memisahkan daerah dari NKRI", "menghapus peran pemerintah pusat", "membuat mata uang daerah", "menutup akses antar daerah"]],
  ["Hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun antara lain \u2026", "hak untuk hidup", ["hak memilih pekerjaan", "hak berlibur", "hak memiliki kendaraan", "hak membuka usaha"]],
  ["Gotong royong mencerminkan nilai Pancasila terutama sila \u2026", "ketiga dan kelima", ["pertama saja", "kedua saja", "keempat saja", "tidak ada kaitannya"]],
  ["Toleransi antarumat beragama berarti \u2026", "menghormati ibadah dan keyakinan orang lain", ["memaksakan keyakinan sendiri", "melarang rumah ibadah lain", "menghindari semua perbedaan", "menganggap agama sendiri paling benar di ruang publik"]],
  ["Cinta tanah air dapat ditunjukkan dengan \u2026", "bangga menggunakan produk dan bahasa Indonesia", ["meremehkan budaya daerah", "menolak belajar sejarah bangsa", "mengutamakan produk asing selalu", "tidak peduli lingkungan"]],
  ["Persatuan Indonesia dapat terancam apabila masyarakat \u2026", "menyebarkan ujaran kebencian berdasarkan SARA", ["menghormati perbedaan budaya", "menggunakan bahasa Indonesia", "ikut musyawarah warga", "membantu korban bencana"]],
  ["Negara hukum berarti \u2026", "kekuasaan dijalankan berdasarkan hukum yang berlaku", ["penguasa bebas menentukan segalanya", "hukum hanya untuk rakyat kecil", "aturan dapat dilanggar pejabat", "tidak ada pengadilan"]],
  ["Kedaulatan rakyat berarti kekuasaan tertinggi berada di tangan \u2026", "rakyat", ["Presiden", "DPR", "partai politik", "Mahkamah Konstitusi"]],
  ["Pancasila sebagai pandangan hidup bangsa berfungsi sebagai \u2026", "pedoman sikap dan perilaku dalam kehidupan bermasyarakat", ["hiasan lambang negara saja", "pengganti semua peraturan", "slogan tanpa makna", "aturan khusus pejabat"]],
  ["Sikap anti korupsi sejak dini dapat dilakukan dengan \u2026", "jujur dalam ujian dan tidak mencontek", ["menyuap petugas agar cepat dilayani", "memakai fasilitas kantor untuk pribadi", "memanipulasi absensi", "menerima titipan proyek"]],
  ["Keberagaman budaya Indonesia sebaiknya disikapi dengan \u2026", "saling menghormati dan menjadikannya kekayaan bangsa", ["memaksakan satu budaya untuk semua", "merendahkan budaya daerah lain", "melarang bahasa daerah", "menghindari pergaulan antar daerah"]],
  ["Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea \u2026", "keempat", ["pertama", "kedua", "ketiga", "kelima"]]
];
function twkExtra(paket) {
  const base = paket - 2;
  const raws = [];
  SILA.forEach(([nomor, bunyi, lambang, contoh], i) => {
    const type = (base + i) % 4;
    if (type === 0) {
      raws.push([
        `Bunyi sila ${nomor.toLowerCase()} Pancasila adalah \u2026`,
        options(bunyi, SILA.map((s) => s[1]), base + i),
        0,
        `Sila ${nomor.toLowerCase()} Pancasila berbunyi \u201C${bunyi}\u201D.`
      ]);
    } else if (type === 1) {
      raws.push([
        `Lambang sila ${nomor.toLowerCase()} Pancasila pada perisai Garuda adalah \u2026`,
        options(lambang, SILA.map((s) => s[2]), base + i),
        0,
        `Sila ${nomor.toLowerCase()} dilambangkan ${lambang.toLowerCase()}.`
      ]);
    } else if (type === 2) {
      raws.push([
        `Contoh pengamalan sila ${nomor.toLowerCase()} Pancasila adalah \u2026`,
        options(contoh, SILA.map((s) => s[3]), base + i),
        0,
        `\u201C${contoh}\u201D merupakan pengamalan sila ${nomor.toLowerCase()} (${bunyi}).`
      ]);
    } else {
      raws.push([
        `\u201C${bunyi}\u201D adalah bunyi sila \u2026 Pancasila.`,
        options(nomor, SILA.map((s) => s[0]), base + i),
        0,
        `\u201C${bunyi}\u201D adalah sila ${nomor.toLowerCase()} Pancasila.`
      ]);
    }
  });
  for (let i = 0;i < 8; i++) {
    const [pasal, topik] = pick2(PASAL, base * 8 + i);
    if ((base + i) % 2 === 0) {
      raws.push([
        `Ketentuan mengenai ${topik} diatur dalam UUD 1945 Pasal \u2026`,
        options(pasal, PASAL.map((p) => p[0]), base * 8 + i),
        0,
        `${topik[0]?.toUpperCase()}${topik.slice(1)} diatur dalam Pasal ${pasal} UUD 1945.`
      ]);
    } else {
      raws.push([
        `Pasal ${pasal} UUD 1945 mengatur tentang \u2026`,
        options(topik, PASAL.map((p) => p[1]), base * 8 + i),
        0,
        `Pasal ${pasal} UUD 1945 mengatur ${topik}.`
      ]);
    }
  }
  for (let i = 0;i < 5; i++) {
    const lembagaIndex = base * 5 + i;
    const [lembaga, fungsi] = pick2(LEMBAGA, lembagaIndex);
    if ((lembagaIndex + Math.floor(lembagaIndex / LEMBAGA.length)) % 2 === 0) {
      raws.push([
        `Lembaga yang bertugas ${fungsi} adalah \u2026`,
        options(lembaga, LEMBAGA.map((l) => l[0]), base * 5 + i),
        0,
        `${lembaga} bertugas ${fungsi}.`
      ]);
    } else {
      raws.push([
        `Tugas utama ${lembaga} adalah \u2026`,
        options(fungsi, LEMBAGA.map((l) => l[1]), base * 5 + i),
        0,
        `${lembaga} bertugas ${fungsi}.`
      ]);
    }
  }
  for (let i = 0;i < 5; i++) {
    if (i % 2 === 0) {
      const [peristiwa, waktu] = pick2(SEJARAH, base * 3 + i);
      raws.push([
        `Peristiwa ${peristiwa} terjadi pada \u2026`,
        options(waktu, SEJARAH.map((s) => s[1]), base * 3 + i),
        0,
        `${peristiwa[0]?.toUpperCase()}${peristiwa.slice(1)} terjadi pada ${waktu}.`
      ]);
    } else {
      const [tokoh, peran] = pick2(TOKOH, base * 3 + i);
      raws.push([
        `${tokoh} dikenal sebagai \u2026`,
        options(peran, TOKOH.map((t) => t[1]), base * 3 + i),
        0,
        `${tokoh} adalah ${peran}.`
      ]);
    }
  }
  for (let i = 0;i < 4; i++) {
    const [budaya, daerah] = pick2(BUDAYA, base * 4 + i);
    raws.push([
      `${budaya} berasal dari daerah \u2026`,
      options(daerah, BUDAYA.map((b) => b[1]), base * 4 + i),
      0,
      `${budaya} berasal dari ${daerah}.`
    ]);
  }
  for (let i = 0;i < 3; i++) {
    const [stem, correct, distractors] = pick2(KONSEP, base * 3 + i);
    raws.push([stem, [correct, ...distractors], 0, `Jawaban yang tepat: ${correct}.`]);
  }
  return raws;
}
var ANALOGI = [
  ["Buku", "Penulis", "Lagu", "Pencipta lagu", ["Penyanyi", "Pendengar", "Radio", "Panggung"]],
  ["Dokter", "Pasien", "Guru", "Murid", ["Sekolah", "Buku", "Kepala sekolah", "Kelas"]],
  ["Api", "Panas", "Es", "Dingin", ["Air", "Putih", "Keras", "Cair"]],
  ["Kaki", "Berjalan", "Mata", "Melihat", ["Mendengar", "Berbicara", "Berpikir", "Menulis"]],
  ["Hujan", "Basah", "Matahari", "Terang", ["Panas sekali", "Siang", "Kering", "Silau"]],
  ["Benih", "Pohon", "Telur", "Ayam", ["Sarang", "Induk", "Kandang", "Bulu"]],
  ["Kunci", "Pintu", "Kata sandi", "Akun", ["Komputer", "Internet", "Layar", "Ponsel"]],
  ["Nelayan", "Laut", "Petani", "Sawah", ["Gunung", "Pasar", "Kota", "Hutan"]]
];
var SINONIM = [
  ["Cermat", "Teliti", ["Ceroboh", "Cepat", "Lalai", "Kasar"]],
  ["Gigih", "Tekun", ["Malas", "Lelah", "Ragu", "Santai"]],
  ["Sederhana", "Tidak berlebihan", ["Mewah", "Rumit", "Mahal", "Megah"]],
  ["Tegas", "Jelas dan pasti", ["Ragu-ragu", "Lembut", "Lambat", "Samar"]],
  ["Berani", "Tidak takut", ["Pengecut", "Cemas", "Gemetar", "Mundur"]],
  ["Rajin", "Suka bekerja", ["Pemalas", "Bosan", "Lambat", "Acuh"]],
  ["Cerdas", "Pandai", ["Bodoh", "Lamban", "Pelupa", "Bingung"]],
  ["Jujur", "Tidak berbohong", ["Licik", "Curang", "Munafik", "Sombong"]]
];
var ANTONIM = [
  ["Mudah", "Sulit", ["Ringan", "Cepat", "Sederhana", "Lancar"]],
  ["Tinggi", "Rendah", ["Besar", "Panjang", "Lebar", "Dalam"]],
  ["Cepat", "Lambat", ["Kencang", "Segera", "Gesit", "Lincah"]],
  ["Terang", "Gelap", ["Cerah", "Jelas", "Bersih", "Putih"]],
  ["Kuat", "Lemah", ["Kokoh", "Tegap", "Sehat", "Berani"]],
  ["Penuh", "Kosong", ["Padat", "Ramai", "Banyak", "Sesak"]],
  ["Awal", "Akhir", ["Mulai", "Pertama", "Pembuka", "Permulaan"]],
  ["Naik", "Turun", ["Mendaki", "Bertambah", "Melonjak", "Tumbuh"]]
];
var KELOMPOK = [
  [["Mangga", "Apel", "Jeruk", "Pisang"], "Wortel"],
  [["Kucing", "Anjing", "Kambing", "Sapi"], "Elang"],
  [["Merah", "Biru", "Hijau", "Kuning"], "Bulat"],
  [["Sepeda", "Motor", "Mobil", "Bus"], "Kapal selam"],
  [["Dokter", "Guru", "Polisi", "Petani"], "Pasien"],
  [["Senin", "Selasa", "Rabu", "Kamis"], "Januari"],
  [["Besi", "Tembaga", "Aluminium", "Emas"], "Kayu"],
  [["Jakarta", "Bandung", "Surabaya", "Medan"], "Jawa Barat"]
];
function tiuExtra(paket) {
  const p = paket;
  const raws = [];
  const add = (stem, opts, explanation) => raws.push([stem, opts, 0, explanation]);
  {
    const a = 3 + p * 2, d = 3 + p;
    const seq = [0, 1, 2, 3, 4].map((i) => a + i * d);
    const next = a + 5 * d;
    add(`Deret ${seq.join(", ")}, \u2026 Bilangan berikutnya adalah \u2026`, numOptions(next, [d, -d, 2, -2]), `Selisih tetap ${d}, jadi berikutnya ${seq[4]} + ${d} = ${next}.`);
  }
  {
    const a = p, r = 2;
    const seq = [0, 1, 2, 3].map((i) => a * r ** i);
    const next = a * r ** 4;
    add(`Deret ${seq.join(", ")}, \u2026 Bilangan berikutnya adalah \u2026`, numOptions(next, [a * 4, -a * 4, a * 8, -a * 2]), `Setiap suku dikali ${r}, jadi berikutnya ${seq[3]} \xD7 ${r} = ${next}.`);
  }
  {
    const start = p + 2;
    const seq = [0, 1, 2, 3].map((i) => (start + i) ** 2);
    const next = (start + 4) ** 2;
    add(`Deret ${seq.join(", ")}, \u2026 Bilangan berikutnya adalah \u2026`, numOptions(next, [2 * start + 9, -(2 * start + 7), 10, -10]), `Deret kuadrat ${start}\xB2, ${start + 1}\xB2, \u2026 berikutnya ${start + 4}\xB2 = ${next}.`);
  }
  {
    const a = 2 + p;
    const diffs = [2, 4, 6, 8];
    const seq = [a];
    for (const d of diffs)
      seq.push(seq[seq.length - 1] + d);
    const next = seq[4] + 10;
    add(`Deret ${seq.join(", ")}, \u2026 Bilangan berikutnya adalah \u2026`, numOptions(next, [2, -2, 4, -4]), `Selisih bertambah 2 setiap langkah (2, 4, 6, 8, 10), jadi berikutnya ${seq[4]} + 10 = ${next}.`);
  }
  {
    const base = 200 + p * 50, pct = 10 + p * 5;
    const result = base + base * pct / 100;
    add(`Sebuah harga ${rp(base * 1000)} naik ${pct}%. Harga setelah kenaikan adalah \u2026`, numOptions(result * 1000, [base * 100, -base * 100, 50000, -50000], rp), `Kenaikan = ${pct}% \xD7 ${rp(base * 1000)} = ${rp(base * pct * 10)}, harga baru ${rp(result * 1000)}.`);
  }
  {
    const price = (100 + p * 20) * 1000, pct = 20;
    const pay = price * (1 - pct / 100);
    add(`Baju seharga ${rp(price)} mendapat diskon ${pct}%. Uang yang harus dibayar adalah \u2026`, numOptions(pay, [1e4, -1e4, 20000, -20000], rp), `Bayar = 80% \xD7 ${rp(price)} = ${rp(pay)}.`);
  }
  {
    const a = 3 + p, priceEach = 4000 + p * 500, b = a + 4;
    add(`${a} buku harganya ${rp(a * priceEach)}. Harga ${b} buku yang sama adalah \u2026`, numOptions(b * priceEach, [priceEach, -priceEach, 2 * priceEach, -2 * priceEach], rp), `Harga satu buku ${rp(priceEach)}, jadi ${b} buku = ${rp(b * priceEach)}.`);
  }
  {
    const workers = 6 + p, days = 12, workers2 = workers + 6;
    const days2 = workers * days / workers2;
    add(`${workers} pekerja menyelesaikan pekerjaan dalam ${days} hari. Jika pekerja menjadi ${workers2} orang, pekerjaan selesai dalam \u2026 hari.`, numOptions(days2, [1, -1, 2, -2]), `Total beban ${workers} \xD7 ${days} = ${workers * days}; dibagi ${workers2} pekerja = ${days2} hari.`);
  }
  {
    const speed = 40 + p * 5, hours = 3;
    add(`Sebuah mobil melaju ${speed} km/jam selama ${hours} jam. Jarak yang ditempuh adalah \u2026 km.`, numOptions(speed * hours, [speed, -speed, 10, -10]), `Jarak = kecepatan \xD7 waktu = ${speed} \xD7 ${hours} = ${speed * hours} km.`);
  }
  {
    const speed = 50 + p * 10, hours = 2 + p % 3;
    add(`Jarak dua kota ${speed * hours} km. Dengan kecepatan ${speed} km/jam, waktu tempuhnya adalah \u2026 jam.`, numOptions(hours, [1, -1, 2, -2]), `Waktu = jarak \xF7 kecepatan = ${speed * hours} \xF7 ${speed} = ${hours} jam.`);
  }
  {
    const values = [70 + p, 75 + p, 80 + p, 85 + p];
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    add(`Nilai ulangan seorang siswa: ${values.join(", ")}. Rata-rata nilainya adalah \u2026`, numOptions(avg, [2.5, -2.5, 5, -5]), `Jumlah ${values.reduce((a, b) => a + b, 0)} dibagi 4 = ${avg}.`);
  }
  {
    const values = [5 + p, 7 + p, 9 + p, 11 + p, 13 + p];
    add(`Median dari data ${values.join(", ")} adalah \u2026`, numOptions(values[2], [2, -2, 4, -4]), `Data sudah urut, nilai tengahnya ${values[2]}.`);
  }
  {
    const a = 12 + p * 6, b = 18 + p * 6;
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const result = gcd(a, b);
    add(`FPB dari ${a} dan ${b} adalah \u2026`, numOptions(result, [result, -Math.max(1, result / 2), 2, -1]), `Pembagi bersama terbesar ${a} dan ${b} adalah ${result}.`);
  }
  {
    const a = 4 + p, b = 6 + p * 2;
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const result = a * b / gcd(a, b);
    add(`KPK dari ${a} dan ${b} adalah \u2026`, numOptions(result, [a, -b, a + b, -a]), `Kelipatan persekutuan terkecil ${a} dan ${b} adalah ${result}.`);
  }
  {
    const den = 4 + p;
    add(`Hasil dari 1/${den} + 2/${den} adalah \u2026`, [`3/${den}`, `2/${den}`, `3/${den * 2}`, `1/${den}`, `4/${den}`], `Penyebut sama, pembilang dijumlahkan: (1+2)/${den} = 3/${den}.`);
  }
  {
    const x = 4 + p, coef = 3, constant = 5;
    add(`Jika ${coef}x + ${constant} = ${coef * x + constant}, nilai x adalah \u2026`, numOptions(x, [1, -1, 2, -2]), `${coef}x = ${coef * x}, jadi x = ${x}.`);
  }
  {
    const child = 8 + p, diff = 24;
    add(`Umur ayah ${diff} tahun lebih tua dari anaknya. Jika umur anak ${child} tahun, umur ayah adalah \u2026 tahun.`, numOptions(child + diff, [2, -2, 4, -4]), `Umur ayah = ${child} + ${diff} = ${child + diff} tahun.`);
  }
  {
    const principal = 1e6, pct = 5 + p;
    const interest = principal * pct / 100;
    add(`Tabungan ${rp(principal)} mendapat bunga ${pct}% per tahun. Bunga setelah 1 tahun adalah \u2026`, numOptions(interest, [1e4, -1e4, 20000, -20000], rp), `Bunga = ${pct}% \xD7 ${rp(principal)} = ${rp(interest)}.`);
  }
  {
    const red = 2 + p, blue = 3 + p, total = red + blue;
    add(`Dalam kantong ada ${red} kelereng merah dan ${blue} kelereng biru. Peluang mengambil kelereng merah adalah \u2026`, [`${red}/${total}`, `${blue}/${total}`, `${red}/${blue}`, `1/${total}`, `${total}/${red}`], `Peluang = ${red} dari total ${total} kelereng = ${red}/${total}.`);
  }
  {
    const length = 10 + p, width = 6 + p;
    add(`Luas persegi panjang berukuran ${length} cm \xD7 ${width} cm adalah \u2026 cm\xB2.`, numOptions(length * width, [length, -width, 20, -20]), `Luas = panjang \xD7 lebar = ${length} \xD7 ${width} = ${length * width} cm\xB2.`);
  }
  {
    const side = 8 + p * 2;
    add(`Keliling persegi dengan sisi ${side} cm adalah \u2026 cm.`, numOptions(side * 4, [side, -side, side * 2, -side * 2]), `Keliling persegi = 4 \xD7 sisi = 4 \xD7 ${side} = ${side * 4} cm.`);
  }
  {
    const a = 5 + p, b = 4, c = 3;
    add(`Volume balok berukuran ${a} cm \xD7 ${b} cm \xD7 ${c} cm adalah \u2026 cm\xB3.`, numOptions(a * b * c, [a * b, -a * c, 24, -24]), `Volume = ${a} \xD7 ${b} \xD7 ${c} = ${a * b * c} cm\xB3.`);
  }
  {
    const a = 40 + p * 5, b = 60;
    const c = 180 - a - b;
    add(`Dua sudut segitiga besarnya ${a}\xB0 dan ${b}\xB0. Sudut ketiga besarnya \u2026\xB0.`, numOptions(c, [10, -10, 20, -20]), `Jumlah sudut segitiga 180\xB0, jadi sudut ketiga = 180 \u2212 ${a} \u2212 ${b} = ${c}\xB0.`);
  }
  {
    const a = 15 + p, b = 12 + p, both = 5;
    add(`Di kelas, ${a} siswa suka matematika, ${b} suka bahasa, dan ${both} suka keduanya. Siswa yang suka matematika atau bahasa ada \u2026 orang.`, numOptions(a + b - both, [both, -both, 2, -2]), `Gabungan = ${a} + ${b} \u2212 ${both} = ${a + b - both} orang.`);
  }
  {
    const n = 6 + p;
    add(`Hasil dari ${n}\xB2 \u2212 ${n} adalah \u2026`, numOptions(n * n - n, [n, -n, 2 * n, -2 * n]), `${n}\xB2 = ${n * n}, dikurangi ${n} menjadi ${n * n - n}.`);
  }
  {
    const names = ["Andi", "Budi", "Citra", "Dewi", "Eko"];
    const name = pick2(names, p);
    add(`Semua peserta tryout membawa kartu ujian. ${name} adalah peserta tryout. Kesimpulan yang benar adalah \u2026`, [
      `${name} membawa kartu ujian`,
      `${name} tidak membawa kartu ujian`,
      `Semua yang membawa kartu ujian adalah ${name}`,
      `${name} mungkin membawa kartu ujian`,
      `Tidak dapat disimpulkan apa pun`
    ], `Karena semua peserta membawa kartu dan ${name} peserta, ${name} membawa kartu ujian.`);
  }
  {
    const [a, b, c, d, distractors] = pick2(ANALOGI, p);
    add(`${a} : ${b} = ${c} : \u2026`, [d, ...distractors], `Hubungan ${a}\u2013${b} sama dengan ${c}\u2013${d}.`);
  }
  {
    const [word, correct, distractors] = pick2(SINONIM, p);
    add(`Sinonim kata \u201C${word.toLowerCase()}\u201D adalah \u2026`, [correct, ...distractors], `\u201C${word}\u201D bersinonim dengan \u201C${correct.toLowerCase()}\u201D.`);
  }
  {
    const [word, correct, distractors] = pick2(ANTONIM, p);
    add(`Antonim kata \u201C${word.toLowerCase()}\u201D adalah \u2026`, [correct, ...distractors], `Lawan kata \u201C${word.toLowerCase()}\u201D adalah \u201C${correct.toLowerCase()}\u201D.`);
  }
  {
    const [members, odd] = pick2(KELOMPOK, p);
    add(`Kata yang tidak sekelompok dengan kata lainnya (${[...members, odd].join(", ")}) adalah \u2026`, [odd, ...members], `${members.join(", ")} sekelompok; ${odd} berbeda kelompok.`);
  }
  {
    const shift = p;
    const word = pick2(["BUKU", "PENA", "MEJA", "KOTA", "DESA"], p);
    const coded = word.split("").map((ch) => String.fromCharCode((ch.charCodeAt(0) - 65 + shift) % 26 + 65)).join("");
    const wrong = (s) => word.split("").map((ch) => String.fromCharCode((ch.charCodeAt(0) - 65 + s) % 26 + 65)).join("");
    add(`Jika setiap huruf digeser ${shift} langkah ke depan dalam alfabet, kata ${word} menjadi \u2026`, [coded, wrong(shift + 1), wrong(shift - 1), wrong(shift + 2), word], `Setiap huruf ${word} digeser ${shift} langkah menjadi ${coded}.`);
  }
  {
    const names = ["Andi", "Budi", "Citra", "Dewi"];
    const first = pick2(names, p);
    const others = names.filter((n) => n !== first);
    add(`${first} lebih tinggi dari ${others[0]}. ${others[0]} lebih tinggi dari ${others[1]}. ${others[1]} lebih tinggi dari ${others[2]}. Yang paling tinggi adalah \u2026`, [first, ...others, "Tidak dapat ditentukan"], `Urutan dari paling tinggi: ${first}, ${others.join(", ")}.`);
  }
  {
    const qty = 2 + p, price = 7500, pay = 1e5;
    const total = qty * price;
    add(`Sinta membeli ${qty} pulpen seharga ${rp(price)} per buah dan membayar dengan ${rp(pay)}. Kembaliannya adalah \u2026`, numOptions(pay - total, [price, -price, 5000, -5000], rp), `Total belanja ${qty} \xD7 ${rp(price)} = ${rp(total)}; kembalian ${rp(pay)} \u2212 ${rp(total)} = ${rp(pay - total)}.`);
  }
  {
    const n = 20 + p * 4;
    add(`Bilangan genap tepat setelah ${n} adalah \u2026`, numOptions(n + 2, [1, -1, 4, -2]), `Bilangan genap berikutnya setelah ${n} adalah ${n + 2}.`);
  }
  {
    const ratioA = 2, ratioB = 3, total = (ratioA + ratioB) * (6 + p);
    const partA = total * ratioA / (ratioA + ratioB);
    add(`Perbandingan uang Ani dan Budi adalah ${ratioA} : ${ratioB}. Jumlah uang mereka ${rp(total * 1000)}. Uang Ani adalah \u2026`, numOptions(partA * 1000, [1e4, -1e4, 20000, -20000], rp), `Uang Ani = ${ratioA}/${ratioA + ratioB} \xD7 ${rp(total * 1000)} = ${rp(partA * 1000)}.`);
  }
  return raws;
}
var TKP_CORES = {
  pelayanan: [
    ["Seorang warga datang dengan berkas tidak lengkap dan tampak kebingungan", "Menjelaskan kekurangan berkas dengan ramah dan memberi daftar periksa agar ia dapat melengkapinya"],
    ["Antrean layanan sangat panjang dan beberapa warga mulai mengeluh", "Mengatur antrean, memberi informasi perkiraan waktu, dan memprioritaskan warga lanjut usia serta disabilitas"],
    ["Warga marah karena layanannya terlambat diproses", "Mendengarkan keluhannya, meminta maaf, lalu mengecek status proses dan memberi kepastian tindak lanjut"],
    ["Seorang warga tidak memahami formulir yang harus diisi", "Membantu menjelaskan isi formulir tanpa mengisikan data pribadinya secara sembarangan"],
    ["Sistem layanan daring sedang gangguan saat banyak warga membutuhkan layanan", "Mengumumkan gangguan, memberi alternatif layanan manual, dan mencatat permohonan agar tetap diproses"],
    ["Warga meminta diprioritaskan karena mengenal pejabat", "Menjelaskan bahwa layanan mengikuti urutan dan aturan yang sama untuk semua warga"],
    ["Seorang ibu membawa anak kecil dan kesulitan mengantre lama", "Menawarkan tempat duduk dan mengarahkan ke jalur prioritas bila tersedia"],
    ["Warga salah membawa dokumen dan harus kembali lagi", "Memberi tahu dokumen yang benar secara tertulis agar kunjungan berikutnya tidak terulang"]
  ],
  jejaring: [
    ["Rekan satu tim belum memahami tugas bersama yang mendesak", "Menjelaskan pembagian tugas dan menawarkan bantuan agar pekerjaan selesai tepat waktu"],
    ["Terjadi perbedaan pendapat dalam rapat tim", "Mendengarkan semua pendapat lalu mencari titik temu berdasarkan data dan tujuan bersama"],
    ["Unit lain terlambat mengirim data yang dibutuhkan tim Anda", "Menghubungi unit tersebut secara sopan, menanyakan kendala, dan menyepakati waktu pengiriman"],
    ["Anggota tim baru kesulitan beradaptasi dengan pekerjaan", "Mendampinginya, memperkenalkan alur kerja, dan memberi kesempatan bertanya"],
    ["Atasan memberi tugas tambahan saat pekerjaan Anda sedang penuh", "Menyampaikan beban kerja saat ini dan meminta prioritas agar semua tugas terkelola"],
    ["Rekan kerja melakukan kesalahan yang memengaruhi hasil tim", "Membahas kesalahan secara pribadi dan membantu memperbaikinya tanpa mempermalukannya"],
    ["Dua rekan berselisih dan mengganggu suasana kerja", "Menjadi penengah secara netral dan mengajak keduanya fokus pada penyelesaian masalah"],
    ["Tim harus bekerja sama dengan instansi lain untuk sebuah program", "Membangun komunikasi yang jelas mengenai peran, jadwal, dan penanggung jawab masing-masing"]
  ],
  sosial: [
    ["Rekan kerja berbeda agama sedang menjalankan ibadah", "Menghormati waktu ibadahnya dan menyesuaikan jadwal rapat bila memungkinkan"],
    ["Di lingkungan kerja terdapat rekan dari berbagai daerah dan budaya", "Menghargai perbedaan dan tidak menjadikan asal daerah sebagai bahan candaan"],
    ["Tetangga kantor mengadakan kegiatan budaya yang berbeda dengan kebiasaan Anda", "Menghormati kegiatan tersebut dan menjaga ketertiban bersama"],
    ["Seorang rekan menyampaikan pendapat dengan logat daerah yang kental", "Mendengarkan isi pendapatnya tanpa mengejek cara bicaranya"],
    ["Masyarakat sekitar kantor mengeluhkan kebisingan kegiatan Anda", "Menindaklanjuti keluhan dan mengatur kegiatan agar tidak mengganggu warga"],
    ["Anda melihat ujaran kebencian terhadap kelompok tertentu di grup percakapan", "Menegur dengan sopan, tidak ikut menyebarkan, dan melaporkan bila melanggar aturan"],
    ["Rekan kerja merayakan hari besar keagamaannya", "Mengucapkan selamat dan menghormati perayaannya"],
    ["Warga dari latar belakang berbeda membutuhkan bantuan yang sama", "Memberikan bantuan secara adil tanpa membeda-bedakan latar belakang"]
  ],
  tik: [
    ["Anda menerima pesan berantai berisi informasi yang belum jelas kebenarannya", "Memeriksa sumber resmi terlebih dahulu dan tidak meneruskan pesan sebelum terverifikasi"],
    ["Data pekerjaan penting tersimpan hanya di satu komputer", "Membuat cadangan data secara berkala di tempat penyimpanan yang aman"],
    ["Anda diminta membagikan kata sandi akun kantor kepada rekan", "Menolak membagikan kata sandi dan menyarankan rekan memakai akunnya sendiri"],
    ["Aplikasi layanan baru mulai digunakan di kantor", "Mempelajari cara penggunaannya dan membantu rekan yang kesulitan"],
    ["Anda menemukan tautan mencurigakan di email kantor", "Tidak mengklik tautan dan melaporkannya kepada pengelola teknologi informasi"],
    ["Dokumen digital harus dikirim ke banyak pihak", "Memastikan dokumen benar, memakai format yang tepat, dan menjaga kerahasiaan data"],
    ["Rapat daring terganggu karena koneksi internet tidak stabil", "Menyiapkan bahan rapat dalam bentuk dokumen dan menyepakati tindak lanjut tertulis"],
    ["Data pribadi warga tersimpan dalam berkas layanan", "Menjaga kerahasiaan data dan hanya menggunakannya untuk keperluan layanan"]
  ],
  profesional: [
    ["Anda melakukan kesalahan dalam laporan yang sudah dikirim", "Segera mengakui kesalahan, memperbaikinya, dan menyampaikan laporan revisi"],
    ["Tenggat pekerjaan sangat dekat dan tugas masih banyak", "Menyusun prioritas, fokus pada yang paling mendesak, dan mengomunikasikan progres kepada atasan"],
    ["Anda belum menguasai keterampilan yang dibutuhkan pekerjaan baru", "Belajar secara mandiri dan mengikuti pelatihan yang relevan"],
    ["Hasil evaluasi menunjukkan kinerja Anda perlu ditingkatkan", "Menerima masukan, membuat rencana perbaikan, dan memantau kemajuannya"],
    ["Pekerjaan Anda selesai lebih cepat dari jadwal", "Memeriksa kembali hasil kerja dan membantu pekerjaan tim lain yang membutuhkan"],
    ["Anda merasa lelah dan konsentrasi menurun saat bekerja", "Mengambil jeda singkat lalu kembali bekerja dengan fokus"],
    ["Atasan meminta laporan mendadak di luar rencana", "Menyesuaikan prioritas dan menyelesaikan laporan sesuai kebutuhan atasan"],
    ["Anda menemukan cara kerja yang lebih efisien", "Mengusulkan cara tersebut kepada tim dengan penjelasan manfaatnya"]
  ],
  integritas: [
    ["Pemohon layanan menawarkan uang agar urusannya dipercepat", "Menolak dengan sopan dan memproses layanan sesuai prosedur"],
    ["Rekan kerja mengajak memanipulasi data laporan", "Menolak ajakan tersebut dan menyarankan data dilaporkan apa adanya"],
    ["Anda melihat dugaan pungutan liar di unit kerja", "Melaporkan dugaan tersebut melalui saluran pengaduan resmi"],
    ["Kerabat meminta bantuan agar diterima bekerja tanpa seleksi", "Menjelaskan bahwa penerimaan harus melalui seleksi yang adil dan transparan"],
    ["Anda ditawari hadiah mahal oleh rekanan setelah proyek selesai", "Menolak hadiah yang berkaitan dengan jabatan sesuai aturan gratifikasi"],
    ["Seseorang menyebarkan paham yang mengancam persatuan bangsa", "Tidak ikut menyebarkan dan melaporkan kepada pihak berwenang bila membahayakan"],
    ["Anda menemukan dokumen rahasia negara tercecer", "Mengamankan dokumen dan menyerahkannya kepada pejabat yang berwenang"],
    ["Rekan kerja mengajak membolos dengan alasan palsu", "Menolak dan tetap masuk kerja sesuai ketentuan"]
  ]
};
var TKP_LESSER = {
  pelayanan: [
    "Membantu sebisa saya, lalu meneruskan ke petugas terkait bila belum selesai",
    "Menunggu arahan atasan sebelum bertindak",
    "Menunda sampai antrean sepi karena bukan tugas utama saya",
    "Menolak membantu karena merepotkan"
  ],
  jejaring: [
    "Membantu sebatas kemampuan saya dan mengoordinasikan sisanya dengan tim",
    "Menunggu orang lain yang mengambil inisiatif",
    "Fokus pada pekerjaan sendiri saja",
    "Mengabaikan masalah tim karena bukan urusan saya"
  ],
  sosial: [
    "Menghormati perbedaan tersebut sebisa saya",
    "Bersikap netral dan tidak ikut campur",
    "Menghindari orang yang berbeda kebiasaan dengan saya",
    "Mengejek perbedaan tersebut bersama rekan lain"
  ],
  tik: [
    "Berhati-hati dan bertanya kepada rekan yang lebih paham teknologi",
    "Menunggu petugas teknologi informasi menangani semuanya",
    "Mengabaikan masalah teknologi tersebut",
    "Menggunakan cara pintas yang berisiko bagi keamanan data"
  ],
  profesional: [
    "Berusaha menyelesaikan sebaik mungkin dan meminta masukan rekan",
    "Menunggu arahan atasan untuk setiap langkah",
    "Menunda pekerjaan sampai suasana hati membaik",
    "Menyalahkan keadaan dan tidak berusaha memperbaiki"
  ],
  integritas: [
    "Menolak secara halus tanpa melaporkan kejadian tersebut",
    "Diam saja agar tidak menimbulkan masalah",
    "Mengikuti ajakan tersebut bila tidak ada yang tahu",
    "Memanfaatkan kesempatan tersebut untuk keuntungan pribadi"
  ]
};
var TKP_CONTEXTS = [
  "Di tempat kerja Anda, ",
  "Saat menjalankan tugas, ",
  "Dalam kegiatan pelayanan dan pekerjaan sehari-hari, ",
  "Ketika bertugas bersama tim, "
];
function tkpExtra(paket) {
  const base = paket - 2;
  const aspects = Object.keys(TKP_CORES);
  const raws = [];
  for (let i = 0;i < 45; i++) {
    const globalIndex = base * 45 + i;
    const coreIndex = globalIndex % 48;
    const aspect = aspects[Math.floor(coreIndex / 8)];
    const cores = TKP_CORES[aspect];
    const [situation, best] = cores[coreIndex % 8];
    const context = pick2(TKP_CONTEXTS, Math.floor(globalIndex / 48));
    const stem = `${context}${situation.charAt(0).toLowerCase()}${situation.slice(1)}. Sikap Anda adalah \u2026`;
    const lesser = TKP_LESSER[aspect];
    raws.push([
      stem,
      [
        [best, 5],
        [lesser[0], 4],
        [lesser[1], 3],
        [lesser[2], 2],
        [lesser[3], 1]
      ],
      `Sikap terbaik adalah ${best.charAt(0).toLowerCase()}${best.slice(1)}.`
    ]);
  }
  return raws;
}
function cpnsExtraRaws(paket) {
  return { twk: twkExtra(paket), tiu: tiuExtra(paket), tkp: tkpExtra(paket) };
}

// src/questions.ts
function shuffled(stem, items, answer) {
  let seed = 0;
  for (let i = 0;i < stem.length; i++)
    seed = seed * 31 + stem.charCodeAt(i) >>> 0;
  const order = items.map((_, i) => i);
  for (let i = order.length - 1;i > 0; i--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    seed = seed >>> 0;
    const j = (seed >>> 8) % (i + 1);
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  return {
    items: order.map((i) => items[i]),
    answer: order.indexOf(answer),
    order
  };
}
var mk = (subtest, raws) => raws.map(([stem, options, answer, explanation]) => {
  const s = shuffled(stem, options, answer);
  return { subtest, stem, options: s.items, answer: s.answer, explanation };
});
var grp = (subtest, passage, raws) => raws.map(([stem, options, answer, explanation]) => {
  const s = shuffled(stem, options, answer);
  return {
    subtest,
    passage,
    stem,
    options: s.items,
    answer: s.answer,
    explanation
  };
});
var tkp = (raws) => raws.map(([stem, opts, explanation]) => {
  const weights = opts.map((o) => o[1]);
  const best = weights.indexOf(Math.max(...weights));
  const s = shuffled(stem, opts, best);
  return {
    subtest: "TKP",
    stem,
    options: s.items.map((o) => o[0]),
    answer: s.answer,
    weights: s.items.map((o) => o[1]),
    explanation
  };
});
var TWK = mk("TWK", [
  [
    "Bunyi sila ketiga Pancasila adalah \u2026",
    ["Kemanusiaan yang adil dan beradab", "Persatuan Indonesia", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan", "Keadilan sosial bagi seluruh rakyat Indonesia", "Ketuhanan Yang Maha Esa"],
    1,
    "Urutan sila Pancasila: (1) Ketuhanan Yang Maha Esa, (2) Kemanusiaan yang adil dan beradab, (3) Persatuan Indonesia, (4) Kerakyatan\u2026, (5) Keadilan sosial\u2026."
  ],
  [
    "Pasal 1 ayat (3) UUD 1945 menegaskan bahwa Indonesia adalah negara \u2026",
    ["Kesatuan", "Republik", "Hukum", "Demokrasi", "Kepulauan"],
    2,
    "Pasal 1 ayat (3) UUD 1945: \u201CNegara Indonesia adalah negara hukum.\u201D Ayat (1) mengatur bentuk negara kesatuan berbentuk republik."
  ],
  [
    "Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya \u2026",
    ["Mpu Prapanca", "Mpu Tantular", "Mpu Kanwa", "Mpu Sedah", "Mpu Panuluh"],
    1,
    "Bhinneka Tunggal Ika terdapat dalam Kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit."
  ],
  [
    "Naskah Proklamasi Kemerdekaan Indonesia dibacakan Soekarno pada 17 Agustus 1945 di \u2026",
    ["Lapangan Ikada, Jakarta", "Gedung Pancasila, Jakarta", "Jalan Pegangsaan Timur No. 56, Jakarta", "Jalan Rengasdengklok, Karawang", "Istana Merdeka, Jakarta"],
    2,
    "Proklamasi dibacakan di rumah Soekarno, Jalan Pegangsaan Timur No. 56, Jakarta (kini Jalan Proklamasi)."
  ],
  [
    "Lembaga negara yang berwenang menguji undang-undang terhadap UUD 1945 adalah \u2026",
    ["Mahkamah Agung", "Mahkamah Konstitusi", "Dewan Perwakilan Rakyat", "Komisi Yudisial", "Badan Pemeriksa Keuangan"],
    1,
    "Pengujian undang-undang terhadap UUD 1945 (judicial review) adalah kewenangan Mahkamah Konstitusi menurut Pasal 24C UUD 1945."
  ],
  [
    "Musyawarah untuk mencapai mufakat dalam pengambilan keputusan merupakan pengamalan sila \u2026",
    ["Pertama", "Kedua", "Ketiga", "Keempat", "Kelima"],
    3,
    "Sila keempat menekankan kerakyatan yang dipimpin hikmat kebijaksanaan dalam permusyawaratan/perwakilan."
  ],
  [
    "Wawasan Nusantara pada hakikatnya adalah cara pandang bangsa Indonesia tentang \u2026",
    ["Keunggulan budaya daerah masing-masing", "Diri dan lingkungannya sebagai satu kesatuan wilayah, bangsa, dan negara", "Pentingnya pertahanan militer di perbatasan", "Kerja sama ekonomi dengan negara tetangga", "Pembagian kekuasaan antara pusat dan daerah"],
    1,
    "Wawasan Nusantara memandang Indonesia sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan."
  ],
  [
    "Bahasa Indonesia ditetapkan sebagai bahasa persatuan pada peristiwa \u2026",
    ["Proklamasi Kemerdekaan 1945", "Sumpah Pemuda 28 Oktober 1928", "Kongres Bahasa Indonesia I tahun 1938", "Dekrit Presiden 5 Juli 1959", "Sidang BPUPKI 1 Juni 1945"],
    1,
    "Ikrar ketiga Sumpah Pemuda 28 Oktober 1928: menjunjung bahasa persatuan, bahasa Indonesia."
  ],
  [
    "Pasal 27 ayat (1) UUD 1945 mengatur tentang \u2026",
    ["Hak warga negara atas pekerjaan", "Kesamaan kedudukan warga negara di dalam hukum dan pemerintahan", "Kewajiban bela negara", "Kemerdekaan berserikat dan berkumpul", "Hak memperoleh pendidikan"],
    1,
    "Pasal 27 ayat (1): segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu."
  ],
  [
    "UUD 1945 telah mengalami perubahan (amandemen) sebanyak \u2026",
    ["Dua kali", "Tiga kali", "Empat kali", "Lima kali", "Enam kali"],
    2,
    "Amandemen UUD 1945 dilakukan empat kali pada 1999, 2000, 2001, dan 2002."
  ],
  [
    "Pemilihan Presiden dan Wakil Presiden secara langsung oleh rakyat diatur dalam UUD 1945 Pasal \u2026",
    ["5", "6", "6A", "7", "7A"],
    2,
    "Pasal 6A ayat (1): Presiden dan Wakil Presiden dipilih dalam satu pasangan secara langsung oleh rakyat."
  ],
  [
    "Bentuk negara Indonesia sebagaimana Pasal 1 ayat (1) UUD 1945 adalah negara kesatuan yang berbentuk \u2026",
    ["Monarki", "Federasi", "Republik", "Konfederasi", "Parlementer"],
    2,
    "Pasal 1 ayat (1): \u201CNegara Indonesia ialah negara kesatuan, yang berbentuk republik.\u201D"
  ],
  [
    "Pancasila sebagai dasar negara tercantum secara eksplisit dalam Pembukaan UUD 1945 alinea \u2026",
    ["Pertama", "Kedua", "Ketiga", "Keempat", "Kelima"],
    3,
    "Rumusan lima sila Pancasila terdapat pada alinea keempat Pembukaan UUD 1945."
  ],
  [
    "Pidato Soekarno yang kemudian dikenal sebagai lahirnya Pancasila disampaikan pada sidang BPUPKI tanggal \u2026",
    ["29 Mei 1945", "1 Juni 1945", "22 Juni 1945", "17 Agustus 1945", "18 Agustus 1945"],
    1,
    "Pada 1 Juni 1945 Soekarno menyampaikan gagasan dasar negara yang diberi nama Pancasila; tanggal itu diperingati sebagai Hari Lahir Pancasila."
  ],
  [
    "Lambang sila kedua Pancasila pada perisai Garuda Pancasila adalah \u2026",
    ["Bintang", "Rantai", "Pohon beringin", "Kepala banteng", "Padi dan kapas"],
    1,
    "Sila kedua dilambangkan rantai; sila pertama bintang, ketiga pohon beringin, keempat kepala banteng, kelima padi dan kapas."
  ],
  [
    "Fungsi DPR menurut Pasal 20A UUD 1945 adalah fungsi legislasi, anggaran, dan \u2026",
    ["Yudikasi", "Pengawasan", "Eksekusi", "Mediasi", "Investigasi"],
    1,
    "Pasal 20A ayat (1): DPR mempunyai fungsi legislasi, fungsi anggaran, dan fungsi pengawasan."
  ],
  [
    "Anggota Dewan Perwakilan Daerah (DPD) dipilih dari \u2026",
    ["Partai politik peserta pemilu", "Setiap provinsi melalui pemilihan umum", "Utusan golongan dan daerah", "Pengangkatan oleh Presiden", "Perwakilan kabupaten/kota"],
    1,
    "Pasal 22C: anggota DPD dipilih dari setiap provinsi melalui pemilihan umum, jumlahnya sama untuk setiap provinsi."
  ],
  [
    "Pemilihan umum pertama di Indonesia dilaksanakan pada tahun \u2026",
    ["1945", "1950", "1955", "1971", "1999"],
    2,
    "Pemilu pertama digelar tahun 1955 untuk memilih anggota DPR dan Konstituante."
  ],
  [
    "Pengakuan kedaulatan Indonesia oleh Belanda terjadi melalui Konferensi Meja Bundar pada tahun \u2026",
    ["1945", "1947", "1948", "1949", "1950"],
    3,
    "Konferensi Meja Bundar di Den Haag tahun 1949 menghasilkan pengakuan kedaulatan kepada Republik Indonesia Serikat."
  ],
  [
    "Contoh pengamalan sila kelima Pancasila dalam kehidupan bernegara adalah \u2026",
    ["Menghormati pemeluk agama lain", "Menjaga persatuan bangsa", "Pemerataan pembangunan dan bantuan sosial yang tepat sasaran", "Bermusyawarah sebelum memutuskan", "Menolong sesama yang kesulitan"],
    2,
    "Sila kelima menekankan keadilan sosial, antara lain pemerataan pembangunan dan kesejahteraan bagi seluruh rakyat."
  ],
  [
    "Kemerdekaan berserikat, berkumpul, dan mengeluarkan pendapat dijamin dalam UUD 1945 Pasal \u2026",
    ["27", "28", "28E", "29", "30"],
    2,
    "Pasal 28E ayat (3): setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat."
  ],
  [
    "Kewajiban warga negara ikut serta dalam usaha pembelaan negara diatur dalam Pasal \u2026",
    ["26 ayat (1)", "27 ayat (3)", "28 ayat (1)", "29 ayat (2)", "30 ayat (1)"],
    1,
    "Pasal 27 ayat (3): setiap warga negara berhak dan wajib ikut serta dalam usaha pembelaan negara."
  ],
  [
    "Lagu Indonesia Raya ciptaan W.R. Supratman pertama kali diperdengarkan pada \u2026",
    ["Proklamasi Kemerdekaan 1945", "Kongres Pemuda II tahun 1928", "Sidang BPUPKI tahun 1945", "Pemilu pertama tahun 1955", "Dekrit Presiden tahun 1959"],
    1,
    "Indonesia Raya diperdengarkan secara instrumental pada Kongres Pemuda II, 28 Oktober 1928."
  ]
]);
var TIU = mk("TIU", [
  [
    "Sinonim kata \u201Cabsah\u201D adalah \u2026",
    ["Batal", "Sah", "Ragu", "Palsu", "Lama"],
    1,
    "Absah berarti sah atau berlaku menurut hukum."
  ],
  [
    "Antonim kata \u201Cekspansi\u201D adalah \u2026",
    ["Perluasan", "Penyusutan", "Pertumbuhan", "Penyebaran", "Pembesaran"],
    1,
    "Ekspansi berarti perluasan; lawan katanya penyusutan (kontraksi)."
  ],
  [
    "Dokter : Pasien = Guru : \u2026",
    ["Sekolah", "Pelajaran", "Murid", "Buku", "Kelas"],
    2,
    "Hubungannya: profesi dan pihak yang dilayani/dibimbingnya. Dokter melayani pasien, guru membimbing murid."
  ],
  [
    "Deret bilangan: 3, 6, 11, 18, 27, \u2026 Bilangan berikutnya adalah \u2026",
    ["34", "36", "38", "40", "41"],
    2,
    "Selisihnya bertambah: +3, +5, +7, +9, sehingga berikutnya +11 \u2192 27 + 11 = 38."
  ],
  [
    "15% dari 240 adalah \u2026",
    ["30", "32", "36", "40", "45"],
    2,
    "15% \xD7 240 = 0,15 \xD7 240 = 36."
  ],
  [
    "Semua pegawai negeri adalah aparatur negara. Sebagian aparatur negara bertugas di daerah. Kesimpulan yang pasti benar adalah \u2026",
    ["Semua pegawai negeri bertugas di daerah", "Sebagian pegawai negeri bertugas di daerah", "Tidak ada pegawai negeri yang bertugas di daerah", "Semua yang bertugas di daerah adalah pegawai negeri", "Tidak dapat dipastikan apakah ada pegawai negeri yang bertugas di daerah"],
    4,
    "Kelompok \u201Csebagian aparatur negara di daerah\u201D belum tentu termasuk pegawai negeri, sehingga tidak ada kesimpulan pasti tentang pegawai negeri di daerah."
  ],
  [
    "Perbandingan umur Andi dan Budi adalah 3 : 4. Jika jumlah umur mereka 35 tahun, umur Budi adalah \u2026",
    ["15 tahun", "18 tahun", "20 tahun", "21 tahun", "24 tahun"],
    2,
    "Total bagian 7 \u2192 35 : 7 = 5 tahun per bagian. Umur Budi = 4 \xD7 5 = 20 tahun."
  ],
  [
    "Kata yang tidak termasuk kelompok yang sama adalah \u2026",
    ["Apel", "Mangga", "Jeruk", "Wortel", "Pisang"],
    3,
    "Apel, mangga, jeruk, dan pisang adalah buah; wortel adalah sayuran umbi."
  ],
  [
    "Sinonim kata \u201Ccermat\u201D adalah \u2026",
    ["Cepat", "Teliti", "Berani", "Sabar", "Kuat"],
    1,
    "Cermat berarti penuh perhatian dan teliti dalam bekerja."
  ],
  [
    "Antonim kata \u201Coptimis\u201D adalah \u2026",
    ["Yakin", "Semangat", "Pesimis", "Berani", "Tenang"],
    2,
    "Optimis (berpengharapan baik) berlawanan dengan pesimis (berpengharapan buruk)."
  ],
  [
    "Pena : Menulis = Kuas : \u2026",
    ["Kanvas", "Melukis", "Warna", "Gambar", "Seniman"],
    1,
    "Hubungannya alat dan kegunaannya: pena untuk menulis, kuas untuk melukis."
  ],
  [
    "Deret bilangan: 2, 6, 12, 20, 30, \u2026 Bilangan berikutnya adalah \u2026",
    ["36", "40", "42", "44", "48"],
    2,
    "Pola n\xD7(n+1): 1\xD72, 2\xD73, 3\xD74, 4\xD75, 5\xD76, berikutnya 6\xD77 = 42."
  ],
  [
    "Deret huruf: B, E, H, K, \u2026 Huruf berikutnya adalah \u2026",
    ["L", "M", "N", "O", "P"],
    2,
    "Setiap huruf melompat 3: B\u2192E\u2192H\u2192K\u2192N."
  ],
  [
    "Suatu pekerjaan selesai dalam 10 hari oleh 6 pekerja. Jika dikerjakan 4 pekerja dengan kecepatan sama, pekerjaan selesai dalam \u2026",
    ["12 hari", "14 hari", "15 hari", "16 hari", "20 hari"],
    2,
    "Total beban 6 \xD7 10 = 60 hari-pekerja. Dibagi 4 pekerja = 15 hari."
  ],
  [
    "Harga barang Rp500.000 didiskon 20%, kemudian didiskon lagi 10% dari harga setelah diskon pertama. Harga akhir adalah \u2026",
    ["Rp350.000", "Rp360.000", "Rp375.000", "Rp380.000", "Rp400.000"],
    1,
    "Setelah diskon 20%: Rp400.000. Diskon 10% berikutnya: Rp400.000 \xD7 0,9 = Rp360.000."
  ],
  [
    "Rata-rata 5 bilangan adalah 12. Jika ditambah satu bilangan, rata-rata 6 bilangan menjadi 13. Bilangan yang ditambahkan adalah \u2026",
    ["15", "16", "17", "18", "20"],
    3,
    "Jumlah awal 5 \xD7 12 = 60. Jumlah baru 6 \xD7 13 = 78. Selisihnya 18."
  ],
  [
    "Sebuah kendaraan melaju 60 km/jam selama 2,5 jam. Jarak yang ditempuh adalah \u2026",
    ["120 km", "135 km", "150 km", "160 km", "180 km"],
    2,
    "Jarak = kecepatan \xD7 waktu = 60 \xD7 2,5 = 150 km."
  ],
  [
    "Jika hujan turun, maka jalanan basah. Jalanan tidak basah. Kesimpulan yang benar adalah \u2026",
    ["Hujan turun", "Tidak hujan", "Mungkin hujan", "Jalanan kering karena panas", "Tidak dapat disimpulkan"],
    1,
    "Modus tollens: jika P\u2192Q dan Q salah, maka P salah. Jalanan tidak basah berarti tidak hujan."
  ],
  [
    "Andi lebih tua dari Budi. Cici lebih muda dari Budi. Dedi adalah yang paling tua. Urutan dari yang termuda adalah \u2026",
    ["Cici, Budi, Andi, Dedi", "Budi, Cici, Andi, Dedi", "Cici, Andi, Budi, Dedi", "Budi, Andi, Cici, Dedi", "Cici, Budi, Dedi, Andi"],
    0,
    "Dedi paling tua, lalu Andi > Budi > Cici. Dari termuda: Cici, Budi, Andi, Dedi."
  ],
  [
    "Pecahan terbesar di antara berikut adalah \u2026",
    ["3/4", "5/7", "7/9", "2/3", "4/5"],
    4,
    "Nilai desimalnya: 0,75; \xB10,71; \xB10,78; \xB10,67; 0,80. Terbesar 4/5."
  ],
  [
    "Bilangan prima di antara pilihan berikut adalah \u2026",
    ["87", "91", "93", "97", "99"],
    3,
    "87=3\xD729, 91=7\xD713, 93=3\xD731, 99=9\xD711. Hanya 97 yang prima."
  ],
  [
    "Haus : Minum = Lapar : \u2026",
    ["Dapur", "Makan", "Kenyang", "Nasi", "Selera"],
    1,
    "Hubungannya kebutuhan dan cara memenuhinya: haus diatasi minum, lapar diatasi makan."
  ],
  [
    "Perbandingan uang A dan B adalah 2 : 5. Jika selisih uang mereka Rp12.000, jumlah uang mereka adalah \u2026",
    ["Rp24.000", "Rp28.000", "Rp32.000", "Rp35.000", "Rp42.000"],
    1,
    "Selisih bagian 3 \u2192 Rp12.000 : 3 = Rp4.000 per bagian. Jumlah 7 bagian = Rp28.000."
  ]
]);
var TKP = tkp([
  [
    "Seorang warga marah-marah karena antrean layanan sangat lama, padahal Anda sedang melayani sesuai urutan. Sikap Anda \u2026",
    [
      ["Meminta warga itu menunggu seperti yang lain tanpa penjelasan", 2],
      ["Tetap tenang, meminta maaf atas ketidaknyamanan, dan menjelaskan perkiraan waktu tunggu", 5],
      ["Mengabaikannya dan melanjutkan pekerjaan", 1],
      ["Memanggil petugas keamanan untuk menenangkannya", 3],
      ["Mendahulukannya agar suasana cepat tenang", 2]
    ],
    "Pelayanan publik menuntut ketenangan, empati, dan penjelasan yang jelas tanpa melanggar urutan antrean."
  ],
  [
    "Teman dekat meminta Anda meloloskan berkasnya yang belum lengkap agar prosesnya cepat. Sikap Anda \u2026",
    [
      ["Meloloskannya karena ia teman dekat", 1],
      ["Menolak dengan sopan dan menjelaskan syarat yang harus dilengkapi", 5],
      ["Meloloskannya asal tidak ada yang tahu", 1],
      ["Meminta imbalan agar mau membantu", 1],
      ["Menyuruhnya mengurus lewat orang lain", 2]
    ],
    "Integritas berarti tidak memberi perlakuan istimewa dan tetap berpegang pada aturan, sambil membantu menjelaskan prosedur yang benar."
  ],
  [
    "Rekan kerja baru tampak kesulitan beradaptasi dan sering terlihat menyendiri. Sikap Anda \u2026",
    [
      ["Membiarkannya, itu urusan pribadinya", 2],
      ["Mengajaknya berkenalan dan menawarkan bantuan memahami pekerjaan", 5],
      ["Melaporkannya ke atasan sebagai pegawai tidak produktif", 1],
      ["Menunggunya meminta bantuan terlebih dahulu", 3],
      ["Mengajak rekan lain membicarakannya", 1]
    ],
    "Jejaring kerja dan kepedulian sosial: menyambut rekan baru dan membantunya beradaptasi memperkuat tim."
  ],
  [
    "Menjelang jam pulang, atasan memberi tugas mendesak yang harus selesai besok pagi. Sikap Anda \u2026",
    [
      ["Menolak karena sudah di luar jam kerja", 1],
      ["Mengerjakannya dan mengatur waktu agar selesai tepat waktu", 5],
      ["Mengerjakannya asal-asalan yang penting selesai", 2],
      ["Melempar tugas itu ke rekan lain", 1],
      ["Menundanya dan berharap atasan lupa", 1]
    ],
    "Profesionalisme: bertanggung jawab menyelesaikan tugas mendesak dengan kualitas tetap terjaga."
  ],
  [
    "Dalam rapat, pendapat Anda berbeda dengan mayoritas tim mengenai cara menyelesaikan masalah. Sikap Anda \u2026",
    [
      ["Memaksakan pendapat Anda karena merasa paling benar", 2],
      ["Menyampaikan pendapat dengan data, lalu menerima keputusan bersama", 5],
      ["Diam saja dan tidak peduli hasilnya", 2],
      ["Keluar dari rapat karena kesal", 1],
      ["Mengajak beberapa rekan menolak keputusan rapat", 1]
    ],
    "Sampaikan gagasan secara argumentatif, kemudian hormati dan jalankan keputusan bersama."
  ],
  [
    "Seorang warga lanjut usia kesulitan menggunakan aplikasi layanan daring dan datang ke kantor Anda. Sikap Anda \u2026",
    [
      ["Menyuruhnya pulang dan mencoba lagi sendiri", 1],
      ["Mendampinginya langkah demi langkah sampai layanannya selesai", 5],
      ["Memintanya meminta bantuan anaknya di rumah", 2],
      ["Mengarahkan ke loket lain tanpa penjelasan", 2],
      ["Mengerjakan semuanya tanpa melibatkannya sama sekali", 3]
    ],
    "Pelayanan inklusif: dampingi warga yang kesulitan teknologi sampai tuntas, sambil tetap melibatkannya."
  ],
  [
    "Anda menyadari ada kesalahan data pada laporan yang sudah Anda kirim ke atasan. Sikap Anda \u2026",
    [
      ["Diam saja, berharap tidak ada yang menyadari", 1],
      ["Segera melapor ke atasan dan mengirimkan perbaikan", 5],
      ["Menyalahkan rekan yang membantu menyusun laporan", 1],
      ["Menunggu sampai atasan menanyakannya", 2],
      ["Mengubah data diam-diam tanpa memberi tahu", 2]
    ],
    "Integritas dan profesionalisme: akui kesalahan, laporkan, dan perbaiki secara terbuka."
  ],
  [
    "Setelah layanan selesai, seorang pemohon memberi amplop berisi uang sebagai tanda terima kasih. Sikap Anda \u2026",
    [
      ["Menerimanya karena diberikan sukarela", 1],
      ["Menolak dengan sopan dan menjelaskan bahwa layanan adalah tugas Anda", 5],
      ["Menerima lalu membaginya ke rekan satu ruangan", 1],
      ["Menerima asal tidak ada saksi", 1],
      ["Meminta jumlahnya ditambah", 1]
    ],
    "Menerima gratifikasi terkait jabatan dilarang; tolak dengan sopan dan jelaskan alasannya."
  ],
  [
    "Beredar pesan berantai di grup kantor berisi informasi yang belum jelas kebenarannya tentang kebijakan instansi. Sikap Anda \u2026",
    [
      ["Meneruskannya agar semua waspada", 1],
      ["Tidak meneruskan dan memeriksa kebenarannya ke sumber resmi", 5],
      ["Menambah komentar yang memperkeruh suasana", 1],
      ["Membiarkannya tanpa peduli", 3],
      ["Menyimpan dan menyebarkannya ke grup lain", 1]
    ],
    "Literasi informasi: verifikasi ke sumber resmi dan jangan ikut menyebar informasi yang belum terbukti."
  ],
  [
    "Seorang rekan gemar menyebarkan gosip tentang rekan lain di jam istirahat. Sikap Anda \u2026",
    [
      ["Ikut mendengarkan dan menimpali", 1],
      ["Tidak ikut serta dan mengalihkan pembicaraan ke hal yang bermanfaat", 5],
      ["Menyebarkan gosip itu ke ruangan lain", 1],
      ["Merekamnya untuk bahan candaan", 1],
      ["Diam saja karena bukan urusan Anda", 3]
    ],
    "Jaga lingkungan kerja yang sehat: jangan ikut menyebar gosip dan alihkan ke pembicaraan positif."
  ],
  [
    "Sistem layanan daring tiba-tiba error saat antrean warga sedang ramai. Sikap Anda \u2026",
    [
      ["Menutup loket dan menyuruh warga pulang", 1],
      ["Mengumumkan kendala, memberi perkiraan waktu, dan menyiapkan layanan manual sementara", 5],
      ["Diam menunggu sistem pulih sendiri", 2],
      ["Menyalahkan bagian teknologi informasi di depan warga", 1],
      ["Melayani hanya warga yang dikenal", 1]
    ],
    "Komunikasi proaktif dan solusi sementara menjaga kepercayaan publik saat terjadi gangguan."
  ],
  [
    "Target tim belum tercapai dan anggota tim mulai saling menyalahkan. Sikap Anda \u2026",
    [
      ["Ikut menyalahkan anggota yang dianggap lambat", 1],
      ["Mengajak tim mengevaluasi penyebab dan membagi ulang tugas secara adil", 5],
      ["Bekerja sendiri tanpa peduli tim", 2],
      ["Melapor ke atasan agar rekan ditegur", 2],
      ["Menyerah karena target terasa mustahil", 1]
    ],
    "Fokus pada solusi: evaluasi bersama dan penataan ulang beban kerja, bukan saling menyalahkan."
  ],
  [
    "Anda bertugas di daerah dengan budaya yang sangat berbeda dari daerah asal Anda. Sikap Anda \u2026",
    [
      ["Memaksakan kebiasaan daerah asal Anda", 1],
      ["Mempelajari dan menghormati adat setempat sambil tetap menjalankan tugas", 5],
      ["Menghindari bergaul dengan warga setempat", 1],
      ["Menganggap budaya setempat lebih rendah", 1],
      ["Meminta dipindahkan sesegera mungkin", 2]
    ],
    "Kepekaan sosial budaya: hormati dan pelajari kearifan lokal di tempat bertugas."
  ],
  [
    "Atasan memberi tugas di luar tugas pokok Anda, tetapi sifatnya mendesak dan penting bagi instansi. Sikap Anda \u2026",
    [
      ["Menolak mentah-mentah karena bukan tugas Anda", 1],
      ["Menerima dan mengerjakannya sebaik mungkin sambil berkoordinasi", 5],
      ["Mengerjakannya dengan setengah hati", 2],
      ["Meminta rekan lain yang mengerjakan", 2],
      ["Menunda sampai ada perintah tertulis", 2]
    ],
    "Fleksibilitas dan loyalitas pada organisasi selama tugas itu sah dan mendesak."
  ],
  [
    "Anda menemukan celah yang memungkinkan data warga diakses pihak tidak berwenang. Sikap Anda \u2026",
    [
      ["Memanfaatkannya untuk kepentingan pribadi", 1],
      ["Segera melaporkan ke atasan/pengelola sistem agar ditutup", 5],
      ["Menceritakannya ke rekan sebagai bahan obrolan", 1],
      ["Diam saja karena bukan bidang Anda", 2],
      ["Menunggu sampai ada insiden", 1]
    ],
    "Keamanan data adalah tanggung jawab bersama; laporkan celah segera melalui jalur resmi."
  ],
  [
    "Jadwal pelatihan daring yang wajib Anda ikuti bentrok dengan jam layanan. Sikap Anda \u2026",
    [
      ["Mengabaikan pelatihan", 1],
      ["Berkoordinasi dengan atasan untuk pengaturan jadwal/pengganti layanan", 5],
      ["Mengikuti pelatihan sambil melayani warga seadanya", 2],
      ["Meminta rekan mengikuti pelatihan atas nama Anda", 1],
      ["Menutup layanan tanpa pemberitahuan", 1]
    ],
    "Pengembangan diri dan layanan sama-sama penting; atur melalui koordinasi, bukan mengorbankan salah satu diam-diam."
  ],
  [
    "Rekan kerja meminta Anda menitipkan absensi kehadiran padahal ia tidak masuk. Sikap Anda \u2026",
    [
      ["Membantunya karena sesama rekan harus saling menolong", 1],
      ["Menolak dan menyarankan ia mengajukan izin resmi", 5],
      ["Membantu asal ia membalas di lain waktu", 1],
      ["Membantu sekali ini saja", 2],
      ["Melaporkannya ke seluruh ruangan", 2]
    ],
    "Menitip absen adalah pelanggaran disiplin; tolak dan arahkan ke prosedur izin yang benar."
  ],
  [
    "Akun media sosial instansi menerima kritik pedas dari warga tentang lambatnya layanan. Sikap Anda sebagai pengelola \u2026",
    [
      ["Menghapus komentar dan memblokir akunnya", 1],
      ["Menanggapi dengan sopan, meminta maaf, dan menindaklanjuti keluhannya", 5],
      ["Membalas dengan nada sinis", 1],
      ["Mengabaikannya", 2],
      ["Meminta warga datang saja ke kantor", 2]
    ],
    "Kritik publik ditanggapi terbuka dan solutif; itu bagian dari akuntabilitas pelayanan."
  ],
  [
    "Usulan perbaikan layanan yang Anda ajukan ditolak atasan. Sikap Anda \u2026",
    [
      ["Berhenti mengusulkan apa pun selamanya", 1],
      ["Menerima keputusan, menanyakan alasannya, dan menyempurnakan usulan", 5],
      ["Tetap menjalankan usulan tanpa izin", 1],
      ["Mengeluh ke rekan-rekan tentang atasan", 1],
      ["Mengajukan usulan yang sama berulang-ulang tanpa perubahan", 2]
    ],
    "Terima keputusan dengan lapang dada dan jadikan masukan untuk memperbaiki usulan berikutnya."
  ],
  [
    "Tim Anda terdiri dari pegawai senior yang gaptek dan pegawai muda yang serba digital. Sikap Anda \u2026",
    [
      ["Membiarkan keduanya bekerja sendiri-sendiri", 2],
      ["Menjembatani keduanya: senior berbagi pengalaman, muda membantu teknologi", 5],
      ["Memihak yang muda karena lebih cepat", 1],
      ["Memihak yang senior karena lebih berpengalaman", 1],
      ["Menghindari kerja tim", 1]
    ],
    "Kolaborasi lintas generasi memadukan pengalaman dan penguasaan teknologi."
  ],
  [
    "Anda diundang menghadiri kegiatan keagamaan rekan yang berbeda keyakinan di lingkungan kerja. Sikap Anda \u2026",
    [
      ["Menolak dengan kasar", 1],
      ["Menghadiri sebagai bentuk penghormatan, tanpa ikut ritual yang bertentangan dengan keyakinan Anda", 5],
      ["Melarang kegiatan itu diadakan", 1],
      ["Datang lalu mencela acaranya", 1],
      ["Mengajak rekan lain memboikot", 1]
    ],
    "Toleransi: menghormati perayaan rekan berbeda keyakinan sambil menjaga keyakinan sendiri."
  ],
  [
    "Berkas permohonan warga yang Anda tangani ternyata terselip dan belum diproses melewati batas waktu. Sikap Anda \u2026",
    [
      ["Menyembunyikannya agar tidak ketahuan", 1],
      ["Segera memproses, menghubungi warga untuk meminta maaf, dan melaporkan ke atasan", 5],
      ["Menyalahkan petugas arsip", 1],
      ["Memproses diam-diam tanpa memberi tahu siapa pun", 3],
      ["Menunggu warga datang menanyakan", 1]
    ],
    "Tanggung jawab dan transparansi: selesaikan, minta maaf, dan laporkan."
  ],
  [
    "Seorang rekan menyebarkan konten yang menghasut kebencian terhadap kelompok tertentu di grup kantor. Sikap Anda \u2026",
    [
      ["Ikut menyebarkannya", 1],
      ["Tidak ikut menyebar, mengingatkan rekan tersebut, dan melaporkan bila berlanjut", 5],
      ["Membiarkannya karena hak berpendapat", 2],
      ["Menimpali dengan candaan", 1],
      ["Keluar grup tanpa tindakan apa pun", 2]
    ],
    "Anti-radikalisme dan intoleransi: jangan menyebar hasutan, ingatkan, dan laporkan melalui jalur yang ada."
  ]
]);
var PU = mk("Penalaran Umum", [
  [
    "Pola bilangan: 4, 9, 16, 25, 36, \u2026 Bilangan berikutnya adalah \u2026",
    ["42", "45", "48", "49", "64"],
    3,
    "Bilangan kuadrat: 2\xB2, 3\xB2, 4\xB2, 5\xB2, 6\xB2, berikutnya 7\xB2 = 49."
  ],
  [
    "Semua peserta tryout yang rajin berlatih mengalami kenaikan skor. Dina mengalami kenaikan skor. Kesimpulan yang tepat adalah \u2026",
    ["Dina pasti rajin berlatih", "Dina mungkin rajin berlatih, tetapi belum tentu", "Dina tidak rajin berlatih", "Semua yang skornya naik adalah peserta tryout", "Dina adalah peserta paling rajin"],
    1,
    "Kenaikan skor bisa disebabkan hal lain; dari premis itu tidak dapat dipastikan Dina rajin berlatih."
  ],
  [
    "Lima siswa antre: Rani di depan Sinta. Tono di belakang Sinta. Umi paling depan. Vina di antara Tono dan \u2026 tidak ada lagi di belakang Vina. Urutan antrean dari depan adalah \u2026",
    ["Umi, Rani, Sinta, Tono, Vina", "Umi, Sinta, Rani, Tono, Vina", "Rani, Umi, Sinta, Vina, Tono", "Umi, Rani, Tono, Sinta, Vina", "Umi, Rani, Sinta, Vina, Tono"],
    0,
    "Umi terdepan, lalu Rani sebelum Sinta, Tono setelah Sinta, dan Vina paling belakang."
  ],
  [
    "Kata yang maknanya paling dekat dengan \u201Cmewujudkan\u201D adalah \u2026",
    ["Mengkhayalkan", "Merealisasikan", "Merencanakan", "Mengharapkan", "Membayangkan"],
    1,
    "Mewujudkan berarti membuat sesuatu menjadi nyata, sama dengan merealisasikan."
  ],
  [
    "Jika harga tiket naik, jumlah penonton turun. Jumlah penonton tidak turun. Kesimpulan yang benar adalah \u2026",
    ["Harga tiket naik", "Harga tiket tidak naik", "Penonton tetap banyak karena film bagus", "Harga tiket mungkin naik", "Tidak dapat disimpulkan"],
    1,
    "Modus tollens: akibat tidak terjadi, maka sebabnya pun tidak terjadi."
  ],
  [
    "Penjualan sebuah toko: Senin 40, Selasa 55, Rabu 48, Kamis 62, Jumat 58 unit. Kenaikan penjualan terbesar terjadi pada hari \u2026",
    ["Selasa", "Rabu", "Kamis", "Jumat", "Senin"],
    0,
    "Kenaikan Selasa 40\u219255 (+15), Kamis 48\u219262 (+14), hari lain turun. Kenaikan terbesar terjadi Selasa."
  ],
  [
    "Umur ayah tiga kali umur anaknya. Selisih umur mereka 24 tahun. Umur anak adalah \u2026",
    ["8 tahun", "10 tahun", "12 tahun", "14 tahun", "16 tahun"],
    2,
    "Misalkan umur anak x, ayah 3x. Selisih 2x = 24 \u2192 x = 12 tahun."
  ],
  [
    "Pola: 1A, 2C, 3E, 4G, \u2026 Pola berikutnya adalah \u2026",
    ["5H", "5I", "5J", "6I", "6H"],
    1,
    "Angka bertambah 1, huruf melompat 2 (A, C, E, G, I). Berikutnya 5I."
  ],
  [
    "Deret: 5, 10, 20, 40, \u2026 Bilangan berikutnya adalah \u2026",
    ["50", "60", "70", "80", "100"],
    3,
    "Setiap bilangan dikali 2: 40 \xD7 2 = 80."
  ],
  [
    "Sebagian mahasiswa adalah atlet. Semua atlet menjaga pola makan. Kesimpulan yang pasti benar adalah \u2026",
    ["Semua mahasiswa menjaga pola makan", "Sebagian mahasiswa menjaga pola makan", "Tidak ada mahasiswa yang menjaga pola makan", "Semua yang menjaga pola makan adalah atlet", "Sebagian atlet adalah mahasiswa yang tidak menjaga pola makan"],
    1,
    "Mahasiswa yang juga atlet pasti menjaga pola makan, jadi sebagian mahasiswa menjaga pola makan."
  ],
  [
    "Sebuah persegi panjang kelilingnya 36 cm dan panjangnya dua kali lebarnya. Luasnya adalah \u2026",
    ["60 cm\xB2", "68 cm\xB2", "72 cm\xB2", "80 cm\xB2", "96 cm\xB2"],
    2,
    "2(p+l)=36 \u2192 p+l=18, p=2l \u2192 3l=18, l=6, p=12. Luas = 72 cm\xB2."
  ],
  [
    "Dalam sebuah kelas 30 siswa, 18 suka matematika, 15 suka bahasa Inggris, dan 8 suka keduanya. Siswa yang tidak suka keduanya ada \u2026",
    ["3", "5", "7", "9", "11"],
    1,
    "Yang suka minimal satu = 18+15\u22128 = 25. Yang tidak suka keduanya = 30\u221225 = 5."
  ],
  [
    "Analogi: Air : Haus = Obat : \u2026",
    ["Dokter", "Sakit", "Apotek", "Resep", "Sehat"],
    1,
    "Air menghilangkan haus, obat mengobati sakit."
  ],
  [
    "Jika 3 pekerja mengecat rumah dalam 8 hari, 6 pekerja dengan kecepatan sama menyelesaikannya dalam \u2026",
    ["2 hari", "3 hari", "4 hari", "5 hari", "6 hari"],
    2,
    "Beban total 24 hari-pekerja; dibagi 6 pekerja = 4 hari."
  ],
  [
    "Pola bilangan: 100, 95, 85, 70, 50, \u2026 Bilangan berikutnya adalah \u2026",
    ["20", "25", "30", "35", "40"],
    1,
    "Pengurangannya bertambah 5: \u22125, \u221210, \u221215, \u221220, berikutnya \u221225 \u2192 25."
  ],
  [
    "Pernyataan: \u201CTidak semua siswa yang pandai matematika menyukai fisika.\u201D Makna pernyataan itu adalah \u2026",
    ["Semua siswa pandai matematika tidak menyukai fisika", "Ada siswa pandai matematika yang tidak menyukai fisika", "Tidak ada siswa yang menyukai fisika", "Siswa yang menyukai fisika pasti pandai matematika", "Sebagian siswa tidak pandai matematika"],
    1,
    "\u201CTidak semua A adalah B\u201D berarti ada A yang bukan B."
  ],
  [
    "Harga sebuah buku setelah diskon 25% adalah Rp60.000. Harga sebelum diskon adalah \u2026",
    ["Rp72.000", "Rp75.000", "Rp80.000", "Rp85.000", "Rp90.000"],
    2,
    "Harga akhir 75% dari harga awal: 60.000 : 0,75 = Rp80.000."
  ],
  [
    "Urutan bilangan dari yang terkecil: 0,6 ; 5/8 ; 62% ; 7/12 ; 0,65 adalah \u2026",
    ["7/12, 0,6, 62%, 5/8, 0,65", "0,6, 7/12, 62%, 5/8, 0,65", "62%, 7/12, 0,6, 0,65, 5/8", "7/12, 62%, 0,6, 5/8, 0,65", "0,65, 5/8, 62%, 0,6, 7/12"],
    0,
    "Nilainya: 7/12\u22480,583, 0,6, 62%=0,62, 5/8=0,625, 0,65 terbesar."
  ],
  [
    "Sebuah dadu dilempar sekali. Peluang muncul mata dadu genap adalah \u2026",
    ["1/6", "1/3", "1/2", "2/3", "5/6"],
    2,
    "Mata genap ada 3 (2,4,6) dari 6 kemungkinan \u2192 3/6 = 1/2."
  ],
  [
    "Kata yang tidak sekelompok dengan yang lain adalah \u2026",
    ["Meja", "Kursi", "Lemari", "Jendela", "Sofa"],
    3,
    "Meja, kursi, lemari, dan sofa adalah perabot (furnitur); jendela bagian bangunan."
  ],
  [
    "Jika A lebih cepat dari B, B lebih cepat dari C, dan D lebih lambat dari C, yang paling lambat adalah \u2026",
    ["A", "B", "C", "D", "Tidak dapat ditentukan"],
    3,
    "Urutan kecepatan A > B > C > D, jadi D paling lambat."
  ],
  [
    "Rata-rata nilai 4 ulangan Dina adalah 80. Agar rata-rata 5 ulangan menjadi 82, nilai ulangan kelima harus \u2026",
    ["85", "88", "90", "92", "95"],
    2,
    "Jumlah 4 ulangan = 320. Target jumlah 5 ulangan = 410. Nilai kelima = 90."
  ],
  [
    "Pola: 2, 3, 5, 8, 13, 21, \u2026 Bilangan berikutnya adalah \u2026",
    ["26", "29", "32", "34", "36"],
    3,
    "Pola Fibonacci: tiap bilangan jumlah dua sebelumnya. 13 + 21 = 34."
  ]
]);
var KUANTITATIF = mk("Kuantitatif", [
  [
    "Jika 3x + 7 = 25, nilai x adalah \u2026",
    ["4", "5", "6", "7", "8"],
    2,
    "3x = 18 \u2192 x = 6."
  ],
  [
    "Sebuah toko memberi diskon 30% untuk barang seharga Rp200.000. Harga yang dibayar adalah \u2026",
    ["Rp120.000", "Rp130.000", "Rp140.000", "Rp150.000", "Rp170.000"],
    2,
    "Diskon Rp60.000, jadi dibayar Rp200.000 \u2212 Rp60.000 = Rp140.000."
  ],
  [
    "Luas lingkaran dengan jari-jari 7 cm (\u03C0 = 22/7) adalah \u2026",
    ["44 cm\xB2", "88 cm\xB2", "132 cm\xB2", "154 cm\xB2", "308 cm\xB2"],
    3,
    "L = \u03C0r\xB2 = 22/7 \xD7 49 = 154 cm\xB2."
  ],
  [
    "Sebuah kantong berisi 4 kelereng merah dan 6 kelereng biru. Peluang mengambil kelereng merah adalah \u2026",
    ["1/5", "2/5", "1/2", "3/5", "4/5"],
    1,
    "Peluang = 4/(4+6) = 4/10 = 2/5."
  ],
  [
    "Jika f(x) = 2x\xB2 \u2212 3, nilai f(3) adalah \u2026",
    ["9", "12", "15", "18", "21"],
    2,
    "f(3) = 2(9) \u2212 3 = 15."
  ],
  [
    "Nilai 2\u2075 \xD7 2\xB3 adalah \u2026",
    ["2\u2078 = 256", "2\xB9\u2075", "64", "128", "512"],
    0,
    "Perkalian pangkat sejenis: pangkat dijumlahkan, 2^(5+3) = 2\u2078 = 256."
  ],
  [
    "Median dari data 5, 8, 3, 9, 7, 8, 6 adalah \u2026",
    ["6", "7", "7,5", "8", "9"],
    1,
    "Data terurut: 3,5,6,7,8,8,9. Nilai tengahnya 7."
  ],
  [
    "Harga 2 buku dan 3 pensil Rp19.000. Harga 1 buku dan 1 pensil Rp8.000. Harga 1 buku adalah \u2026",
    ["Rp3.000", "Rp4.000", "Rp5.000", "Rp6.000", "Rp7.000"],
    2,
    "Dari persamaan kedua pensil = 8.000 \u2212 buku. Substitusi: 2b + 3(8.000\u2212b) = 19.000 \u2192 b = Rp5.000."
  ],
  [
    "Akar-akar persamaan x\xB2 \u2212 5x + 6 = 0 adalah \u2026",
    ["1 dan 6", "2 dan 3", "\u22122 dan \u22123", "1 dan 5", "\u22121 dan \u22126"],
    1,
    "Faktorkan: (x\u22122)(x\u22123) = 0 \u2192 x = 2 atau x = 3."
  ],
  [
    "Suku ke-10 barisan aritmetika 3, 7, 11, 15, \u2026 adalah \u2026",
    ["35", "37", "39", "41", "43"],
    2,
    "a=3, b=4. U10 = 3 + 9\xD74 = 39."
  ],
  [
    "Volume kubus dengan rusuk 6 cm adalah \u2026",
    ["36 cm\xB3", "108 cm\xB3", "180 cm\xB3", "216 cm\xB3", "360 cm\xB3"],
    3,
    "V = s\xB3 = 6\xB3 = 216 cm\xB3."
  ],
  [
    "Nilai log 1000 (logaritma basis 10) adalah \u2026",
    ["2", "3", "10", "100", "1000"],
    1,
    "10\xB3 = 1000, jadi log 1000 = 3."
  ],
  [
    "Jika sin \u03B8 = 3/5 dan \u03B8 sudut lancip, nilai cos \u03B8 adalah \u2026",
    ["3/4", "4/5", "5/4", "5/3", "4/3"],
    1,
    "Tripel Pythagoras 3-4-5: sisi samping 4, miring 5 \u2192 cos \u03B8 = 4/5."
  ],
  [
    "Modus dari data 4, 6, 6, 7, 8, 6, 9, 7 adalah \u2026",
    ["4", "6", "7", "8", "9"],
    1,
    "Angka 6 muncul paling sering (3 kali)."
  ],
  [
    "Himpunan penyelesaian 2x \u2212 4 > 6 adalah \u2026",
    ["x > 1", "x > 3", "x > 5", "x < 5", "x > 10"],
    2,
    "2x > 10 \u2192 x > 5."
  ],
  [
    "Sebuah segitiga siku-siku memiliki sisi tegak 6 cm dan 8 cm. Panjang sisi miringnya adalah \u2026",
    ["9 cm", "10 cm", "12 cm", "14 cm", "15 cm"],
    1,
    "\u221A(6\xB2+8\xB2) = \u221A(36+64) = \u221A100 = 10 cm."
  ],
  [
    "Jumlah 20 suku pertama deret aritmetika dengan suku pertama 2 dan beda 3 adalah \u2026",
    ["590", "600", "610", "620", "630"],
    2,
    "S20 = 20/2 \xD7 (2\xD72 + 19\xD73) = 10 \xD7 61 = 610."
  ],
  [
    "Gradien garis yang melalui titik (1, 2) dan (4, 11) adalah \u2026",
    ["2", "3", "4", "5", "9"],
    1,
    "m = (11\u22122)/(4\u22121) = 9/3 = 3."
  ],
  [
    "Bentuk sederhana dari \u221A50 adalah \u2026",
    ["2\u221A5", "5\u221A2", "10\u221A5", "25\u221A2", "5\u221A10"],
    1,
    "\u221A50 = \u221A(25\xD72) = 5\u221A2."
  ],
  [
    "Dalam 40 siswa, 25 suka sepak bola dan 20 suka basket, 10 suka keduanya. Yang hanya suka sepak bola ada \u2026",
    ["10", "15", "20", "25", "35"],
    1,
    "Hanya sepak bola = 25 \u2212 10 = 15 siswa."
  ],
  [
    "Peluang muncul dua mata dadu berjumlah 7 pada pelemparan dua dadu adalah \u2026",
    ["1/12", "1/6", "5/36", "7/36", "1/4"],
    1,
    "Pasangan berjumlah 7 ada 6 dari 36 kemungkinan \u2192 6/36 = 1/6."
  ],
  [
    "Jika a : b = 3 : 4 dan b : c = 2 : 5, perbandingan a : b : c adalah \u2026",
    ["3 : 4 : 5", "3 : 4 : 10", "6 : 8 : 10", "3 : 2 : 5", "6 : 4 : 5"],
    1,
    "Samakan b: a:b = 3:4 dan b:c = 4:10 \u2192 a:b:c = 3:4:10."
  ],
  [
    "Sebuah tabungan Rp1.000.000 berbunga tunggal 6% per tahun. Bunga setelah 2 tahun adalah \u2026",
    ["Rp60.000", "Rp90.000", "Rp120.000", "Rp160.000", "Rp600.000"],
    2,
    "Bunga per tahun Rp60.000, dua tahun Rp120.000."
  ]
]);
var LITERASI = [
  ...grp("Literasi", "Hutan mangrove melindungi pesisir dari abrasi dan menjadi tempat berkembang biak ikan serta kepiting. Akar mangrove yang rapat juga menahan lumpur sehingga air laut di sekitarnya lebih jernih. Sayangnya, banyak hutan mangrove ditebang untuk tambak dan permukiman. Akibatnya, garis pantai makin terkikis dan hasil tangkapan nelayan menurun.", [
    [
      "Gagasan utama teks tersebut adalah \u2026",
      ["Cara menanam mangrove di pesisir", "Manfaat hutan mangrove dan dampak kerusakannya", "Hasil tangkapan nelayan yang menurun", "Pembangunan tambak di pesisir", "Kejernihan air laut di sekitar mangrove"],
      1,
      "Teks membahas manfaat mangrove (melindungi pesisir, habitat, menjernihkan air) dan dampak penebangannya."
    ],
    [
      "Menurut teks, hasil tangkapan nelayan menurun karena \u2026",
      ["Air laut menjadi keruh", "Tambak semakin banyak", "Hutan mangrove sebagai tempat berkembang biak ikan rusak", "Garis pantai semakin panjang", "Kepiting berpindah ke tambak"],
      2,
      "Mangrove adalah tempat berkembang biak ikan dan kepiting; kerusakannya membuat tangkapan menurun."
    ],
    [
      "Kata \u201Cabrasi\u201D dalam teks bermakna \u2026",
      ["Pengikisan pantai oleh gelombang laut", "Penanaman kembali hutan pantai", "Pengendapan lumpur di muara", "Naiknya permukaan air laut", "Pencemaran air oleh limbah"],
      0,
      "Abrasi adalah pengikisan daratan pantai akibat gelombang dan arus laut."
    ]
  ]),
  ...grp("Literasi", "Kebiasaan membaca 15 menit setiap hari terbukti membantu siswa memahami pelajaran lebih cepat. Penelitian pada 200 siswa sekolah menengah menunjukkan kelompok yang membaca rutin memperoleh nilai pemahaman bacaan 18% lebih tinggi daripada kelompok yang tidak. Para peneliti menekankan bahwa yang terpenting adalah konsistensi, bukan lamanya waktu membaca dalam sekali duduk.", [
    [
      "Simpulan yang tepat dari teks tersebut adalah \u2026",
      ["Membaca lama dalam sekali duduk paling efektif", "Konsistensi membaca harian meningkatkan pemahaman bacaan", "Siswa sekolah menengah tidak suka membaca", "Nilai pemahaman bacaan ditentukan oleh bakat", "Membaca 15 menit tidak berpengaruh apa-apa"],
      1,
      "Penelitian menunjukkan pembaca rutin unggul 18% dan kuncinya konsistensi."
    ],
    [
      "Data \u201C18% lebih tinggi\u201D dalam teks berfungsi sebagai \u2026",
      ["Hiasan agar teks menarik", "Bukti pendukung temuan penelitian", "Pendapat pribadi penulis", "Perbandingan antarnegara", "Target yang harus dicapai siswa"],
      1,
      "Angka hasil penelitian dipakai sebagai bukti empiris pendukung gagasan."
    ],
    [
      "Kata \u201Ckonsistensi\u201D dalam teks paling dekat maknanya dengan \u2026",
      ["Kecepatan", "Keteraturan yang terus-menerus", "Kesungguhan sesaat", "Kemampuan mengingat", "Kebebasan memilih bacaan"],
      1,
      "Konsistensi berarti dilakukan secara tetap dan terus-menerus."
    ]
  ]),
  ...grp("Literasi", "Regular exercise improves not only physical health but also memory and concentration. Studies show that students who exercise at least three times a week tend to score higher on tests. Exercise increases blood flow to the brain, which helps brain cells work better.", [
    [
      "What is the main idea of the text?",
      ["Exercise is only good for physical health", "Students should exercise every day", "Regular exercise benefits both body and brain", "Tests are easier for athletic students", "Blood flow determines intelligence"],
      2,
      "The text states exercise improves physical health, memory, and concentration."
    ],
    [
      "According to the text, exercise helps the brain by \u2026",
      ["reducing the need for sleep", "increasing blood flow to the brain", "making tests shorter", "improving eyesight", "replacing study time"],
      1,
      "The last sentence: exercise increases blood flow to the brain, helping brain cells work better."
    ]
  ]),
  ...grp("Literasi", "Sampah plastik yang dibuang ke sungai akhirnya bermuara ke laut dan terurai menjadi mikroplastik. Partikel kecil ini dimakan plankton, lalu berpindah ke ikan kecil, ikan besar, dan akhirnya ke manusia melalui rantai makanan. Para ilmuwan menemukan mikroplastik bahkan di dalam air minum kemasan. Mengurangi plastik sekali pakai dan mengelola sampah dari sumbernya menjadi langkah yang tidak bisa ditunda.", [
    [
      "Urutan perpindahan mikroplastik menurut teks adalah \u2026",
      ["Ikan besar \u2192 ikan kecil \u2192 plankton \u2192 manusia", "Plankton \u2192 ikan kecil \u2192 ikan besar \u2192 manusia", "Manusia \u2192 ikan besar \u2192 plankton \u2192 ikan kecil", "Air minum \u2192 plankton \u2192 manusia \u2192 ikan", "Sungai \u2192 manusia \u2192 ikan kecil \u2192 plankton"],
      1,
      "Teks menyebutkan: dimakan plankton, berpindah ke ikan kecil, ikan besar, lalu manusia."
    ],
    [
      "Sikap penulis terhadap pengelolaan sampah plastik adalah \u2026",
      ["Ragu-ragu", "Mendesak untuk segera bertindak", "Menolak pembatasan plastik", "Tidak peduli", "Menyerahkan sepenuhnya pada ilmuwan"],
      1,
      "Kalimat terakhir: langkah mengurangi plastik \u201Ctidak bisa ditunda\u201D menunjukkan urgensi."
    ],
    [
      "Kata \u201Cbermuara\u201D dalam teks berarti \u2026",
      ["Berputar-putar", "Berakhir atau mengalir ke", "Mengendap di dasar", "Terpecah menjadi kecil", "Menguap ke udara"],
      1,
      "Sungai bermuara ke laut artinya aliran sungai berakhir/mengalir ke laut."
    ],
    [
      "Pernyataan yang sesuai isi teks adalah \u2026",
      ["Mikroplastik hanya ditemukan di laut", "Air minum kemasan bebas mikroplastik", "Mikroplastik ditemukan juga dalam air minum kemasan", "Plankton tidak memakan mikroplastik", "Sampah plastik cepat terurai di sungai"],
      2,
      "Teks: ilmuwan menemukan mikroplastik bahkan di dalam air minum kemasan."
    ]
  ]),
  ...grp("Literasi", "Batik bukan sekadar kain bermotif. Setiap motif batik tradisional menyimpan makna: motif parang melambangkan kekuatan dan kesinambungan, sedangkan motif kawung melambangkan kesucian dan pengendalian diri. Pada 2009, UNESCO menetapkan batik Indonesia sebagai Warisan Budaya Takbenda. Pengakuan itu mendorong generasi muda kembali bangga memakai batik, tidak hanya pada acara resmi, tetapi juga dalam keseharian.", [
    [
      "Makna motif kawung menurut teks adalah \u2026",
      ["Kekuatan dan kesinambungan", "Kesucian dan pengendalian diri", "Kemakmuran dan keberuntungan", "Keberanian dan ketegasan", "Kesuburan dan kehidupan"],
      1,
      "Teks menyebutkan motif kawung melambangkan kesucian dan pengendalian diri."
    ],
    [
      "Dampak penetapan batik sebagai Warisan Budaya Takbenda adalah \u2026",
      ["Batik hanya dipakai pada acara resmi", "Harga batik turun drastis", "Generasi muda kembali bangga memakai batik", "Motif batik tidak boleh diubah", "Batik dilarang diekspor"],
      2,
      "Pengakuan UNESCO mendorong generasi muda bangga memakai batik dalam keseharian."
    ],
    [
      "Kata \u201Ctakbenda\u201D pada frasa Warisan Budaya Takbenda berarti \u2026",
      ["Tidak berharga", "Tidak berwujud fisik", "Tidak dapat diwariskan", "Tidak diakui dunia", "Tidak bermotif"],
      1,
      "Takbenda = tidak berwujud benda fisik, berupa tradisi, pengetahuan, dan keterampilan."
    ],
    [
      "Tujuan utama penulis teks tersebut adalah \u2026",
      ["Mengajarkan cara membuat batik", "Menjelaskan makna dan kebanggaan terhadap batik", "Mempromosikan toko batik tertentu", "Membandingkan batik antardaerah", "Mengritik pemakaian batik modern"],
      1,
      "Teks menjelaskan makna motif dan kebangkitan kebanggaan memakai batik."
    ]
  ]),
  ...grp("Literasi", "Online learning offers flexibility, but it also requires self-discipline. Without a fixed schedule, many students postpone their assignments until the last minute. Teachers suggest setting a daily study routine and a dedicated workspace to stay focused. In the end, technology is only a tool; the student's habits determine the result.", [
    [
      "What is the main problem of online learning mentioned in the text?",
      ["Expensive internet access", "Lack of self-discipline and postponing work", "Too many assignments", "Unqualified teachers", "Limited learning materials"],
      1,
      "The text highlights the need for self-discipline; students postpone assignments."
    ],
    [
      "The word \u201Cpostpone\u201D is closest in meaning to \u2026",
      ["finish early", "delay", "submit", "ignore completely", "repeat"],
      1,
      "Postpone means to delay something to a later time."
    ],
    [
      "According to the text, what determines a student's result in online learning?",
      ["The technology used", "The student's habits", "The teacher's schedule", "The workspace size", "The number of assignments"],
      1,
      "Last sentence: technology is only a tool; the student's habits determine the result."
    ],
    [
      "Teachers suggest students to \u2026",
      ["study only at night", "buy new devices", "set a daily routine and dedicated workspace", "avoid online classes", "work in groups only"],
      2,
      "Teachers suggest a daily study routine and a dedicated workspace."
    ]
  ]),
  ...grp("Literasi", "Harga kebutuhan pokok yang naik menjelang hari raya adalah fenomena tahunan. Permintaan yang melonjak sementara pasokan tetap membuat harga terdorong naik. Pemerintah biasanya menggelar operasi pasar dan memastikan distribusi lancar untuk menahan lonjakan. Bagi rumah tangga, menyusun daftar belanja dan membeli lebih awal dapat mengurangi beban pengeluaran.", [
    [
      "Penyebab kenaikan harga kebutuhan pokok menurut teks adalah \u2026",
      ["Pasokan bertambah", "Permintaan melonjak sementara pasokan tetap", "Pemerintah menggelar operasi pasar", "Rumah tangga berbelanja lebih awal", "Distribusi semakin lancar"],
      1,
      "Teks: permintaan melonjak, pasokan tetap, harga terdorong naik."
    ],
    [
      "Upaya pemerintah menahan lonjakan harga adalah \u2026",
      ["Menaikkan pajak", "Menggelar operasi pasar dan melancarkan distribusi", "Melarang penjualan kebutuhan pokok", "Mengimpor semua kebutuhan", "Menetapkan harga sesukanya"],
      1,
      "Pemerintah menggelar operasi pasar dan memastikan distribusi lancar."
    ],
    [
      "Saran teks bagi rumah tangga adalah \u2026",
      ["Berbelanja sebanyak-banyaknya", "Menyusun daftar belanja dan membeli lebih awal", "Menunda belanja sampai hari raya", "Membeli di pasar termahal", "Tidak perlu merencanakan pengeluaran"],
      1,
      "Kalimat terakhir menyarankan daftar belanja dan membeli lebih awal."
    ]
  ])
];
var TWK_EXTRA = mk("TWK", [
  [
    "Piagam Jakarta dirumuskan pada tanggal \u2026",
    ["1 Juni 1945", "22 Juni 1945", "17 Agustus 1945", "18 Agustus 1945", "28 Oktober 1928"],
    1,
    "Piagam Jakarta dirumuskan Panitia Sembilan pada 22 Juni 1945 dan menjadi cikal bakal Pembukaan UUD 1945."
  ],
  [
    "Deklarasi Djuanda tahun 1957 menegaskan Indonesia sebagai negara \u2026",
    ["Federasi", "Kepulauan (archipelagic state)", "Monarki konstitusional", "Netral permanen", "Agraris"],
    1,
    "Deklarasi Djuanda menyatakan laut di antara pulau-pulau Indonesia adalah bagian wilayah NKRI, konsep negara kepulauan."
  ],
  [
    "Pasal 33 ayat (3) UUD 1945 mengatur bahwa bumi, air, dan kekayaan alam dikuasai negara dan dipergunakan untuk \u2026",
    ["Kepentingan pemerintah", "Sebesar-besar kemakmuran rakyat", "Pembangunan ibu kota", "Kepentingan investor", "Pertahanan negara"],
    1,
    "Pasal 33 ayat (3): dipergunakan untuk sebesar-besar kemakmuran rakyat."
  ],
  [
    "Hak asasi manusia dalam UUD 1945 diatur terutama pada Pasal \u2026",
    ["26", "27", "28A\u201328J", "29", "31"],
    2,
    "Bab XA tentang Hak Asasi Manusia memuat Pasal 28A sampai 28J, hasil amandemen kedua."
  ],
  [
    "Setiap warga negara berhak mendapat pendidikan. Ketentuan ini terdapat dalam Pasal \u2026",
    ["28C", "29 ayat (2)", "30 ayat (1)", "31 ayat (1)", "34 ayat (1)"],
    3,
    "Pasal 31 ayat (1): setiap warga negara berhak mendapat pendidikan."
  ],
  [
    "Fakir miskin dan anak-anak terlantar dipelihara oleh negara, sesuai Pasal \u2026",
    ["31", "32", "33", "34 ayat (1)", "37"],
    3,
    "Pasal 34 ayat (1) UUD 1945 mengatur pemeliharaan fakir miskin dan anak terlantar oleh negara."
  ],
  [
    "Perubahan UUD 1945 dilakukan oleh MPR dengan syarat persetujuan sekurang-kurangnya \u2026 dari seluruh anggota MPR, sesuai Pasal 37.",
    ["Sepertiga", "Setengah", "Dua pertiga", "Tiga perempat", "Seluruhnya"],
    3,
    "Pasal 37 ayat (4): keputusan perubahan pasal UUD dilakukan dengan persetujuan sekurang-kurangnya lima puluh persen ditambah satu dari seluruh anggota MPR."
  ],
  [
    "Sikap rela berkorban demi kepentingan bangsa di atas kepentingan pribadi mencerminkan nilai \u2026",
    ["Individualisme", "Nasionalisme", "Liberalisme", "Primordialisme", "Etnosentrisme"],
    1,
    "Nasionalisme menempatkan kepentingan bangsa dan negara di atas kepentingan pribadi atau golongan."
  ],
  [
    "Seorang ASN menolak hadiah dari rekanan proyek dan melaporkannya ke atasan. Sikap ini mencerminkan nilai \u2026",
    ["Integritas", "Popularitas", "Loyalitas pribadi", "Kreativitas", "Kompetisi"],
    0,
    "Menolak gratifikasi dan melaporkannya adalah wujud integritas: jujur dan konsisten pada aturan."
  ],
  [
    "Ikut serta menjaga keamanan lingkungan melalui ronda dan tidak menyebar hoaks adalah contoh \u2026",
    ["Bela negara dalam kehidupan sehari-hari", "Kampanye politik", "Mobilisasi militer", "Wajib militer", "Pertahanan sipil bersenjata"],
    0,
    "Bela negara tidak hanya militer; menjaga keamanan dan ketertiban lingkungan adalah wujudnya bagi warga sipil."
  ],
  [
    "Pembukaan UUD 1945 alinea pertama menyatakan bahwa kemerdekaan adalah hak segala bangsa dan penjajahan harus dihapuskan karena tidak sesuai dengan \u2026",
    ["Persatuan Indonesia", "Perikemanusiaan dan perikeadilan", "Keadilan sosial", "Kerakyatan", "Ketuhanan"],
    1,
    "Alinea pertama: penjajahan di atas dunia harus dihapuskan karena tidak sesuai dengan perikemanusiaan dan perikeadilan."
  ],
  [
    "Wilayah Negara Kesatuan Republik Indonesia menurut Pasal 25A UUD 1945 adalah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batasnya ditetapkan dengan \u2026",
    ["Peraturan presiden", "Undang-undang", "Keputusan menteri", "Perjanjian adat", "Ketetapan MPR"],
    1,
    "Pasal 25A: batas wilayah NKRI ditetapkan dengan undang-undang."
  ],
  [
    "Kata baku yang tepat menurut kaidah Bahasa Indonesia adalah \u2026",
    ["Apotik", "Ijin", "Jadwal", "Nasehat", "Resiko"],
    2,
    "Bentuk baku: apotek, izin, jadwal, nasihat, risiko. Yang sudah baku adalah \u201Cjadwal\u201D."
  ],
  [
    "Kalimat yang menggunakan tanda baca dengan benar adalah \u2026",
    ["Ibu membeli beras, gula dan kopi.", "Ibu membeli beras, gula, dan kopi.", "Ibu membeli, beras gula dan kopi.", "Ibu, membeli beras gula, dan kopi.", "Ibu membeli beras gula dan, kopi."],
    1,
    "Perincian tiga unsur atau lebih dipisahkan koma, termasuk sebelum kata \u201Cdan\u201D pada unsur terakhir."
  ],
  [
    "Bhinneka Tunggal Ika sebagai semboyan negara diatur dalam UUD 1945 Pasal \u2026",
    ["35", "36", "36A", "36B", "36C"],
    3,
    "Pasal 36A mengatur lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika."
  ]
]);
var TIU_EXTRA = mk("TIU", [
  [
    "Sinonim kata \u201Ceksklusif\u201D adalah \u2026",
    ["Umum", "Khusus", "Terbuka", "Biasa", "Murah"],
    1,
    "Eksklusif berarti khusus, terbatas pada pihak tertentu."
  ],
  [
    "Antonim kata \u201Ckonkret\u201D adalah \u2026",
    ["Nyata", "Jelas", "Abstrak", "Padat", "Berwujud"],
    2,
    "Konkret berarti nyata/berwujud; lawannya abstrak."
  ],
  [
    "Kompor : Api = Lampu : \u2026",
    ["Listrik", "Cahaya", "Saklar", "Bohlam", "Ruangan"],
    1,
    "Hubungannya alat dan yang dihasilkan: kompor menghasilkan api, lampu menghasilkan cahaya."
  ],
  [
    "Deret: 1, 4, 9, 16, 25, \u2026 Berikutnya adalah \u2026",
    ["30", "32", "36", "40", "49"],
    2,
    "Bilangan kuadrat 1\xB2 sampai 5\xB2, berikutnya 6\xB2 = 36."
  ],
  [
    "Deret: 81, 27, 9, 3, \u2026 Berikutnya adalah \u2026",
    ["0", "1", "2", "3", "6"],
    1,
    "Setiap bilangan dibagi 3: 3 : 3 = 1."
  ],
  [
    "Nilai 0,25 \xD7 480 adalah \u2026",
    ["100", "110", "120", "125", "140"],
    2,
    "0,25 adalah seperempat; 480 : 4 = 120."
  ],
  [
    "Jika x = 4 dan y = 3, nilai x\xB2 + y\xB2 adalah \u2026",
    ["12", "14", "20", "25", "49"],
    3,
    "16 + 9 = 25."
  ],
  [
    "Semua dokter adalah sarjana. Sebagian sarjana adalah penulis. Kesimpulan yang pasti benar adalah \u2026",
    ["Sebagian dokter adalah penulis", "Semua penulis adalah dokter", "Tidak ada dokter yang penulis", "Tidak dapat dipastikan ada dokter yang penulis", "Semua sarjana adalah dokter"],
    3,
    "Penulis yang sarjana belum tentu dokter, jadi hubungan dokter\u2013penulis tidak dapat dipastikan."
  ],
  [
    "Sebuah mobil menempuh 180 km dalam 3 jam. Kecepatan rata-ratanya adalah \u2026",
    ["50 km/jam", "55 km/jam", "60 km/jam", "65 km/jam", "90 km/jam"],
    2,
    "180 : 3 = 60 km/jam."
  ],
  [
    "KPK dari 12 dan 18 adalah \u2026",
    ["24", "30", "36", "48", "72"],
    2,
    "Kelipatan persekutuan terkecil 12 dan 18 adalah 36."
  ],
  [
    "FPB dari 24 dan 36 adalah \u2026",
    ["6", "8", "12", "18", "24"],
    2,
    "Faktor persekutuan terbesar 24 dan 36 adalah 12."
  ],
  [
    "Harga beli Rp80.000, dijual Rp92.000. Persentase keuntungan adalah \u2026",
    ["10%", "12%", "15%", "20%", "25%"],
    2,
    "Untung Rp12.000 dari modal Rp80.000 = 15%."
  ],
  [
    "Deret huruf: A, C, F, J, O, \u2026 Huruf berikutnya adalah \u2026",
    ["S", "T", "U", "V", "W"],
    2,
    "Lompatannya bertambah: +2, +3, +4, +5, berikutnya +6 dari O menjadi U."
  ],
  [
    "Jika 5 buku harganya Rp75.000, harga 8 buku yang sama adalah \u2026",
    ["Rp100.000", "Rp110.000", "Rp120.000", "Rp125.000", "Rp150.000"],
    2,
    "Satu buku Rp15.000; 8 \xD7 Rp15.000 = Rp120.000."
  ],
  [
    "Pola gambar berputar 90\xB0 searah jarum jam setiap langkah. Setelah 4 langkah, posisi gambar \u2026",
    ["Terbalik", "Kembali seperti semula", "Berputar 180\xB0", "Berputar 270\xB0", "Tidak berubah sejak awal"],
    1,
    "4 \xD7 90\xB0 = 360\xB0, posisi kembali seperti semula."
  ],
  [
    "Dalam matriks 3\xD73, tiap baris berisi lingkaran, segitiga, dan persegi tepat satu kali. Jika baris ketiga sudah berisi lingkaran dan persegi, kotak terakhir berisi \u2026",
    ["Lingkaran", "Segitiga", "Persegi", "Bintang", "Tidak dapat ditentukan"],
    1,
    "Setiap bentuk muncul sekali per baris; yang belum ada adalah segitiga."
  ],
  [
    "Perbandingan kelereng merah dan biru 5 : 3. Jika kelereng merah 25 butir, jumlah seluruh kelereng adalah \u2026",
    ["30", "35", "40", "45", "50"],
    2,
    "Satu bagian = 25 : 5 = 5. Total 8 bagian = 40 butir."
  ],
  [
    "Sebuah tali dipotong menjadi 4 bagian sama panjang. Jika panjang awal 2,4 meter, tiap potongan adalah \u2026",
    ["40 cm", "50 cm", "60 cm", "80 cm", "120 cm"],
    2,
    "2,4 m = 240 cm; 240 : 4 = 60 cm."
  ],
  [
    "Analogi: Lebah : Madu = Sapi : \u2026",
    ["Rumput", "Kandang", "Susu", "Peternak", "Daging olahan"],
    2,
    "Hubungannya hewan dan hasil yang dimanfaatkan manusia: lebah menghasilkan madu, sapi menghasilkan susu."
  ],
  [
    "Jika hari ini Rabu, 100 hari lagi adalah hari \u2026",
    ["Senin", "Selasa", "Rabu", "Jumat", "Sabtu"],
    3,
    "100 : 7 sisa 2. Rabu + 2 hari = Jumat."
  ]
]);
var TKP_EXTRA = tkp([
  [
    "Warga mengeluh karena berkasnya bolak-balik kurang syarat. Sikap Anda \u2026",
    [
      ["Memintanya membaca sendiri papan pengumuman", 2],
      ["Menjelaskan daftar syarat lengkap dan menandai yang belum ada agar tidak bolak-balik lagi", 5],
      ["Menyuruhnya datang lagi minggu depan", 1],
      ["Memproses berkasnya apa adanya", 1],
      ["Menyerahkannya ke petugas lain", 2]
    ],
    "Pelayanan publik: beri informasi lengkap dan jelas sejak awal agar warga tidak dirugikan waktu dan biaya."
  ],
  [
    "Rekan satu tim sering terlambat menyelesaikan bagiannya sehingga pekerjaan Anda ikut tertunda. Sikap Anda \u2026",
    [
      ["Melaporkannya diam-diam ke atasan", 2],
      ["Membicarakannya baik-baik dan menawarkan bantuan mengatur prioritas", 5],
      ["Mengerjakan bagiannya sambil menggerutu", 2],
      ["Membalas dengan ikut menunda pekerjaan", 1],
      ["Membicarakannya ke rekan lain", 1]
    ],
    "Jejaring kerja: komunikasikan langsung dengan empati dan cari solusi bersama."
  ],
  [
    "Anda diminta menjadi panitia kegiatan kantor di luar jam kerja tanpa honor. Sikap Anda \u2026",
    [
      ["Menolak karena tidak ada honor", 1],
      ["Bersedia dan menjalankannya dengan sungguh-sungguh", 5],
      ["Bersedia asal namanya dicantumkan", 2],
      ["Mencari alasan untuk menghindar", 1],
      ["Ikut tetapi tidak mengerjakan apa pun", 1]
    ],
    "Profesionalisme dan loyalitas organisasi: berkontribusi tanpa semata-mata berhitung imbalan."
  ],
  [
    "Aplikasi layanan baru diluncurkan dan Anda belum menguasainya. Sikap Anda \u2026",
    [
      ["Menghindari tugas yang memakai aplikasi itu", 1],
      ["Mempelajarinya lewat panduan dan bertanya ke rekan yang sudah bisa", 5],
      ["Menunggu pelatihan resmi entah kapan", 2],
      ["Meminta warga memakai cara lama saja", 1],
      ["Mengeluh aplikasi menyulitkan", 1]
    ],
    "TIK: proaktif belajar teknologi baru agar layanan tetap berjalan."
  ],
  [
    "Warga dari suku berbeda mengadakan acara adat di lingkungan kantor. Sikap Anda \u2026",
    [
      ["Melarangnya karena mengganggu", 1],
      ["Menghormati dan ikut menjaga kelancaran acara selama sesuai aturan", 5],
      ["Mengabaikan sepenuhnya", 2],
      ["Mencemooh adat tersebut", 1],
      ["Meminta acara dipindah jauh-jauh", 1]
    ],
    "Sosial budaya: menghormati keberagaman adat di lingkungan kerja."
  ],
  [
    "Ada tawaran dari vendor untuk memenangkan tender dengan imbalan pribadi. Sikap Anda \u2026",
    [
      ["Menerima asal tidak ketahuan", 1],
      ["Menolak dan melaporkan tawaran itu melalui jalur resmi", 5],
      ["Menolak tetapi diam saja", 3],
      ["Meminta imbalan lebih besar", 1],
      ["Mengalihkan tawaran ke rekan", 1]
    ],
    "Integritas dan anti-korupsi: tolak dan laporkan gratifikasi/suap."
  ],
  [
    "Atasan mengkritik hasil kerja Anda di depan rekan-rekan. Sikap Anda \u2026",
    [
      ["Membalas kritik dengan nada tinggi", 1],
      ["Mendengarkan, mencatat masukan, dan memperbaikinya", 5],
      ["Diam dan menyimpan dendam", 2],
      ["Menyalahkan rekan lain", 1],
      ["Berhenti berusaha lebih baik", 1]
    ],
    "Profesionalisme: terima kritik sebagai bahan perbaikan."
  ],
  [
    "Grup WhatsApp keluarga menyebarkan ajakan membenci kelompok agama tertentu. Sikap Anda \u2026",
    [
      ["Ikut menyebarkannya", 1],
      ["Tidak meneruskan dan mengingatkan dengan sopan bahwa itu ujaran kebencian", 5],
      ["Membiarkannya saja", 2],
      ["Menimpali dengan candaan", 1],
      ["Menyimpan untuk disebar nanti", 1]
    ],
    "Anti-radikalisme: jangan menyebar ujaran kebencian, ingatkan dengan cara baik."
  ],
  [
    "Antrean panjang dan seorang ibu membawa bayi rewel. Sikap Anda sebagai petugas \u2026",
    [
      ["Tetap sesuai antrean tanpa pengecualian dan tanpa penjelasan", 2],
      ["Mengarahkan ke jalur prioritas bila tersedia, atau meminta izin antrean lain dengan sopan", 5],
      ["Menyuruhnya pulang saja", 1],
      ["Mengabaikannya", 1],
      ["Memarahinya karena bayi berisik", 1]
    ],
    "Pelayanan inklusif: kelompok rentan mendapat prioritas sesuai ketentuan."
  ],
  [
    "Data pribadi warga tanpa sengaja terlihat di layar komputer Anda saat ada tamu. Sikap Anda \u2026",
    [
      ["Membiarkannya", 1],
      ["Segera menutup/mengunci layar dan memastikan data tidak terbaca pihak lain", 5],
      ["Menunjukkan ke tamu sebagai bahan obrolan", 1],
      ["Mencetaknya untuk arsip pribadi", 1],
      ["Memotretnya", 1]
    ],
    "Keamanan data: lindungi data pribadi warga dari akses pihak tidak berwenang."
  ],
  [
    "Tim Anda gagal mencapai target karena strategi yang Anda usulkan. Sikap Anda \u2026",
    [
      ["Menyalahkan anggota tim", 1],
      ["Mengakui, mengevaluasi penyebab, dan menyusun strategi perbaikan", 5],
      ["Pura-pura tidak tahu", 1],
      ["Berhenti mengusulkan strategi", 2],
      ["Mengubah laporan agar terlihat berhasil", 1]
    ],
    "Tanggung jawab: akui kegagalan dan perbaiki, bukan memanipulasi laporan."
  ],
  [
    "Rekan kerja mengajak bolos bersama saat atasan dinas luar. Sikap Anda \u2026",
    [
      ["Ikut karena tidak ada yang mengawasi", 1],
      ["Menolak dan tetap bekerja seperti biasa", 5],
      ["Ikut asal sebentar", 2],
      ["Melaporkan dengan menyebar gosip", 2],
      ["Menitip absen lalu pergi", 1]
    ],
    "Disiplin dan integritas tidak bergantung pada ada-tidaknya pengawasan."
  ],
  [
    "Warga meminta layanan dipercepat dengan memberi uang pelicin. Sikap Anda \u2026",
    [
      ["Menerima dan mempercepat", 1],
      ["Menolak dengan sopan dan memproses sesuai urutan serta standar waktu", 5],
      ["Menerima asal jumlahnya kecil", 1],
      ["Meminta warga menunggu lebih lama sebagai hukuman", 2],
      ["Mengalihkan ke calo", 1]
    ],
    "Pungutan liar dilarang; layanan berjalan sesuai prosedur dan urutan."
  ],
  [
    "Anda menemukan dompet berisi uang dan KTP di area layanan. Sikap Anda \u2026",
    [
      ["Mengambil uangnya", 1],
      ["Menyerahkannya ke petugas keamanan/lost and found dan mengumumkannya", 5],
      ["Membiarkannya di tempat", 2],
      ["Menyimpannya sampai ada yang mencari", 2],
      ["Membagikan isinya ke rekan", 1]
    ],
    "Kejujuran: serahkan barang temuan melalui mekanisme resmi."
  ],
  [
    "Perubahan jadwal kerja mendadak membuat rencana pribadi Anda berantakan. Sikap Anda \u2026",
    [
      ["Menolak perubahan mentah-mentah", 1],
      ["Menyesuaikan rencana dan tetap menjalankan tugas dengan baik", 5],
      ["Bekerja setengah hati sebagai protes", 1],
      ["Mengajak rekan mogok", 1],
      ["Mengabaikan jadwal baru", 1]
    ],
    "Adaptabilitas: fleksibel menghadapi perubahan demi tugas."
  ],
  [
    "Seorang rekan menyampaikan ide yang menurut Anda kurang tepat di forum. Sikap Anda \u2026",
    [
      ["Menertawakannya", 1],
      ["Menanggapi idenya dengan argumen dan data, bukan menyerang pribadi", 5],
      ["Diam lalu menggunjingkannya", 1],
      ["Memotong pembicaraannya kasar", 1],
      ["Mengajak forum menolak tanpa alasan", 1]
    ],
    "Komunikasi profesional: kritik gagasan, bukan orangnya."
  ],
  [
    "Anda ditugaskan mendampingi tamu dari daerah lain yang belum mengenal kota Anda. Sikap Anda \u2026",
    [
      ["Menyerahkannya begitu saja", 1],
      ["Menyambut ramah dan membantu kebutuhan informasinya selama bertugas", 5],
      ["Meminta imbalan atas bantuan", 1],
      ["Menghindar karena merepotkan", 1],
      ["Memberi informasi seadanya", 2]
    ],
    "Keramahtamahan dan jejaring kerja memperkuat citra instansi."
  ],
  [
    "Berkas penting hilang dari meja Anda. Sikap Anda \u2026",
    [
      ["Diam berharap muncul sendiri", 1],
      ["Segera mencari, melapor ke atasan, dan menyiapkan salinan/pengganti", 5],
      ["Menyalahkan petugas kebersihan", 1],
      ["Membuat berkas palsu pengganti", 1],
      ["Menunggu ditanya atasan", 2]
    ],
    "Transparansi dan tanggung jawab atas dokumen kerja."
  ],
  [
    "Media sosial pribadi Anda dikomentari warga soal layanan kantor. Sikap Anda \u2026",
    [
      ["Membalas dengan emosi", 1],
      ["Mengarahkan ke kanal resmi pengaduan dengan sopan", 5],
      ["Menghapus dan memblokir semua pengkritik", 2],
      ["Membocorkan data internal untuk membela diri", 1],
      ["Mengabaikan sambil mengejek", 1]
    ],
    "Jaga etika bermedia sosial ASN dan arahkan keluhan ke kanal resmi."
  ],
  [
    "Kesempatan pelatihan terbatas dan rekan Anda lebih membutuhkan. Sikap Anda \u2026",
    [
      ["Merebut jatahnya", 1],
      ["Mendukung rekan tersebut dan mencari kesempatan belajar lain", 5],
      ["Menghalanginya ikut", 1],
      ["Mengeluh ke semua orang", 2],
      ["Menolak semua pelatihan selamanya", 1]
    ],
    "Kolaborasi: dahulukan kebutuhan tim, tetap kembangkan diri lewat jalur lain."
  ],
  [
    "Warga lanjut usia datang tanpa membawa dokumen lengkap. Sikap Anda \u2026",
    [
      ["Menyuruhnya pulang dengan nada ketus", 1],
      ["Menjelaskan kekurangan dengan sabar dan membantu cara melengkapinya", 5],
      ["Memproses tanpa dokumen", 1],
      ["Mengabaikannya", 1],
      ["Memintanya membayar jasa perantara", 1]
    ],
    "Empati pelayanan, terutama kepada lansia, tanpa melanggar syarat."
  ],
  [
    "Anda melihat rekan mengakses data warga untuk kepentingan pribadi. Sikap Anda \u2026",
    [
      ["Ikut memanfaatkan", 1],
      ["Mengingatkan dan melaporkan melalui jalur resmi bila berlanjut", 5],
      ["Diam saja", 2],
      ["Merekam untuk disebar", 1],
      ["Meminta bagian", 1]
    ],
    "Penyalahgunaan data adalah pelanggaran; ingatkan dan laporkan."
  ],
  [
    "Pekerjaan menumpuk dan tenggat bersamaan. Sikap Anda \u2026",
    [
      ["Panik dan tidak mengerjakan apa pun", 1],
      ["Menyusun prioritas, mengerjakan yang paling mendesak, dan berkomunikasi dengan atasan", 5],
      ["Mengerjakan yang paling mudah saja", 2],
      ["Melempar semua ke rekan", 1],
      ["Pulang lebih awal", 1]
    ],
    "Manajemen waktu dan komunikasi prioritas."
  ],
  [
    "Keluarga meminta Anda memakai fasilitas kantor untuk acara pribadi. Sikap Anda \u2026",
    [
      ["Mengizinkan diam-diam", 1],
      ["Menolak dengan penjelasan bahwa fasilitas kantor untuk kepentingan dinas", 5],
      ["Mengizinkan asal membayar ke Anda", 1],
      ["Memakai tanpa izin atasan", 1],
      ["Meminjamkan atas nama rekan", 1]
    ],
    "Aset negara hanya untuk kepentingan dinas."
  ],
  [
    "Rekan berbeda agama sedang berpuasa dan Anda ingin makan siang. Sikap Anda \u2026",
    [
      ["Makan di depannya sambil mengejek", 1],
      ["Tetap makan sewajarnya dengan menjaga perasaan, misalnya tidak memamerkan", 5],
      ["Memaksanya ikut makan", 1],
      ["Melarangnya berpuasa di kantor", 1],
      ["Menggunjingkan kebiasaannya", 1]
    ],
    "Toleransi: menghormati ibadah rekan tanpa mengorbankan kebutuhan sendiri secara wajar."
  ],
  [
    "Informasi di situs resmi instansi ternyata keliru dan Anda mengetahuinya. Sikap Anda \u2026",
    [
      ["Membiarkannya", 1],
      ["Melaporkan ke pengelola situs agar segera diperbaiki", 5],
      ["Menyebarkan kekeliruan itu sebagai bahan olok-olok", 1],
      ["Mengubahnya sendiri tanpa izin akses", 2],
      ["Menunggu warga protes", 2]
    ],
    "Kepedulian pada akurasi informasi publik."
  ],
  [
    "Atasan meminta laporan selesai hari ini padahal data belum lengkap. Sikap Anda \u2026",
    [
      ["Mengarang data agar laporan selesai", 1],
      ["Menyampaikan kondisi data apa adanya dan menawarkan laporan sementara dengan catatan kekurangan", 5],
      ["Menolak tanpa penjelasan", 2],
      ["Menyerahkan laporan kosong", 1],
      ["Menyalin laporan bulan lalu", 1]
    ],
    "Kejujuran data lebih penting daripada laporan yang tampak selesai."
  ],
  [
    "Anda menjadi anggota tim lintas bidang dengan orang-orang yang belum dikenal. Sikap Anda \u2026",
    [
      ["Bekerja sendiri tanpa berkenalan", 1],
      ["Memperkenalkan diri, memahami peran masing-masing, dan aktif berkoordinasi", 5],
      ["Menunggu diperintah terus", 2],
      ["Mendominasi semua keputusan", 1],
      ["Menghindari rapat tim", 1]
    ],
    "Jejaring kerja lintas bidang dibangun lewat komunikasi aktif."
  ],
  [
    "Warga mengancam akan memviralkan Anda karena layanannya belum selesai. Sikap Anda \u2026",
    [
      ["Mengancam balik", 1],
      ["Tetap tenang, menjelaskan status proses dan kepastian waktu penyelesaiannya", 5],
      ["Mempercepat dengan melanggar urutan", 2],
      ["Mengusirnya", 1],
      ["Memberi uang agar diam", 1]
    ],
    "Hadapi tekanan publik dengan ketenangan dan kepastian informasi, tanpa melanggar prosedur."
  ],
  [
    "Anda menyadari rekan menyebarkan paham yang mengarah pada kekerasan atas nama agama. Sikap Anda \u2026",
    [
      ["Ikut menyebarkan", 1],
      ["Tidak ikut, mengingatkan, dan melaporkan ke atasan/aparat sesuai prosedur", 5],
      ["Membiarkannya karena urusan pribadi", 2],
      ["Menjadikannya bahan candaan", 1],
      ["Menyimpannya untuk diri sendiri", 1]
    ],
    "Anti-radikalisme: cegah penyebaran paham kekerasan melalui jalur resmi."
  ]
]);
var PU_EXTRA = mk("Penalaran Umum", [
  [
    "Pola: 3, 7, 15, 31, 63, \u2026 Berikutnya adalah \u2026",
    ["95", "111", "127", "128", "135"],
    2,
    "Tiap bilangan dikali 2 lalu ditambah 1: 63 \xD7 2 + 1 = 127."
  ],
  [
    "Semua kucing adalah mamalia. Semua mamalia menyusui anaknya. Kesimpulan yang pasti benar adalah \u2026",
    ["Semua mamalia adalah kucing", "Semua kucing menyusui anaknya", "Sebagian mamalia bukan kucing", "Tidak ada kucing yang menyusui", "Semua yang menyusui adalah kucing"],
    1,
    "Silogisme: kucing \u2282 mamalia \u2282 menyusui, jadi semua kucing menyusui anaknya."
  ],
  [
    "Harga 1 kg beras Rp14.000. Uang Rp100.000 cukup untuk membeli beras paling banyak \u2026",
    ["6 kg", "7 kg", "7,5 kg", "8 kg", "9 kg"],
    1,
    "7 kg = Rp98.000. 8 kg = Rp112.000 melebihi uang, jadi paling banyak 7 kg utuh."
  ],
  [
    "Deret: 2, 5, 10, 17, 26, \u2026 Berikutnya adalah \u2026",
    ["33", "35", "37", "39", "41"],
    2,
    "Selisih +3, +5, +7, +9, berikutnya +11 \u2192 37."
  ],
  [
    "Jika semua siswa yang lulus mendapat sertifikat dan Rudi tidak mendapat sertifikat, maka \u2026",
    ["Rudi lulus", "Rudi tidak lulus", "Rudi mungkin lulus", "Semua siswa lulus", "Rudi mendapat sertifikat lain"],
    1,
    "Modus tollens: tidak mendapat sertifikat berarti tidak termasuk yang lulus."
  ],
  [
    "Sebuah tangki berisi 240 liter. Keran mengosongkan 15 liter per menit. Tangki kosong dalam \u2026",
    ["12 menit", "14 menit", "16 menit", "18 menit", "20 menit"],
    2,
    "240 : 15 = 16 menit."
  ],
  [
    "Kata yang tidak sekelompok: \u2026",
    ["Biola", "Gitar", "Piano", "Terompet", "Suling"],
    2,
    "Biola, gitar, terompet, dan suling dimainkan dengan cara digesek/dipetik/ditiup melodi tunggal; piano adalah instrumen tuts. (Pengelompokan: piano satu-satunya instrumen keyboard.)"
  ],
  [
    "Analogi: Perpustakaan : Buku = Apotek : \u2026",
    ["Dokter", "Obat", "Pasien", "Resep", "Rumah sakit"],
    1,
    "Hubungannya tempat dan barang yang disediakan: perpustakaan menyediakan buku, apotek menyediakan obat."
  ],
  [
    "Umur Dedi 5 tahun lebih tua dari Eka. Jumlah umur mereka 27 tahun. Umur Eka adalah \u2026",
    ["10 tahun", "11 tahun", "12 tahun", "13 tahun", "16 tahun"],
    1,
    "Eka = (27 \u2212 5) : 2 = 11 tahun."
  ],
  [
    "Pola huruf: Z, X, V, T, \u2026 Berikutnya adalah \u2026",
    ["S", "R", "Q", "P", "O"],
    1,
    "Mundur 2 huruf tiap langkah: T mundur 2 menjadi R."
  ],
  [
    "Data penjualan: 12, 15, 15, 18, 20. Rata-ratanya adalah \u2026",
    ["15", "16", "17", "18", "20"],
    1,
    "Jumlah 80 dibagi 5 = 16."
  ],
  [
    "Sebagian guru adalah penulis. Semua penulis suka membaca. Kesimpulan yang pasti benar adalah \u2026",
    ["Semua guru suka membaca", "Sebagian guru suka membaca", "Tidak ada guru yang suka membaca", "Semua yang suka membaca adalah guru", "Sebagian penulis adalah guru yang tidak suka membaca"],
    1,
    "Guru yang penulis pasti suka membaca, jadi sebagian guru suka membaca."
  ],
  [
    "Sebuah persegi sisinya 9 cm. Kelilingnya adalah \u2026",
    ["18 cm", "27 cm", "36 cm", "45 cm", "81 cm"],
    2,
    "Keliling persegi = 4 \xD7 9 = 36 cm."
  ],
  [
    "Jika 4/5 dari suatu bilangan adalah 60, bilangan itu adalah \u2026",
    ["64", "70", "75", "80", "96"],
    2,
    "Bilangan = 60 \xD7 5/4 = 75."
  ],
  [
    "Urutan dari terbesar: 3/5 ; 0,58 ; 62% ; 5/8 adalah \u2026",
    ["5/8, 62%, 3/5, 0,58", "62%, 5/8, 0,58, 3/5", "3/5, 5/8, 62%, 0,58", "5/8, 3/5, 62%, 0,58", "0,58, 3/5, 62%, 5/8"],
    0,
    "Nilainya: 5/8=0,625, 62%=0,62, 3/5=0,60, 0,58 terkecil."
  ],
  [
    "Lima orang duduk melingkar. Andi di sebelah kanan Budi, Cici berhadapan dengan Budi, Dedi di sebelah kiri Cici, Eka sisanya. Yang duduk di sebelah kiri Andi adalah \u2026",
    ["Budi", "Cici", "Dedi", "Eka", "Tidak dapat ditentukan"],
    4,
    "Posisi melingkar lima orang tidak memberi hubungan berhadapan yang tegas; informasi tidak cukup menentukan tetangga kiri Andi."
  ],
  [
    "Sebuah kereta berangkat pukul 07.15 dan tiba pukul 10.00. Lama perjalanan adalah \u2026",
    ["2 jam 15 menit", "2 jam 30 menit", "2 jam 45 menit", "3 jam", "3 jam 15 menit"],
    2,
    "Dari 07.15 ke 10.00 adalah 2 jam 45 menit."
  ],
  [
    "Pola: 1, 1, 2, 6, 24, \u2026 Berikutnya adalah \u2026",
    ["48", "72", "96", "120", "144"],
    3,
    "Pengalinya bertambah: \xD71, \xD72, \xD73, \xD74, berikutnya \xD75 \u2192 120."
  ],
  [
    "Pernyataan \u201CSemua peserta yang datang tepat waktu boleh masuk\u201D setara dengan \u2026",
    ["Peserta yang tidak boleh masuk pasti datang terlambat", "Peserta yang boleh masuk pasti datang tepat waktu", "Peserta yang datang terlambat boleh masuk", "Semua peserta datang tepat waktu", "Tidak ada peserta yang boleh masuk"],
    0,
    "Kontraposisi: tidak boleh masuk \u2192 tidak datang tepat waktu (terlambat)."
  ],
  [
    "Tiga bilangan berurutan jumlahnya 51. Bilangan terbesar adalah \u2026",
    ["16", "17", "18", "19", "20"],
    2,
    "Bilangan tengah 51 : 3 = 17, jadi terbesar 18."
  ],
  [
    "Sebuah toko menjual 3 kaos seharga 2 kaos (beli 2 gratis 1). Jika harga 1 kaos Rp90.000, harga rata-rata per kaos yang dibayar adalah \u2026",
    ["Rp45.000", "Rp60.000", "Rp75.000", "Rp90.000", "Rp120.000"],
    1,
    "Bayar 2 \xD7 Rp90.000 = Rp180.000 untuk 3 kaos \u2192 Rp60.000 per kaos."
  ],
  [
    "Kata yang maknanya paling dekat dengan \u201Cgigih\u201D adalah \u2026",
    ["Malas", "Ulet", "Ragu", "Cepat", "Kuat"],
    1,
    "Gigih berarti ulet dan tidak mudah menyerah."
  ],
  [
    "Dalam 30 siswa, 12 membawa bekal, 10 membeli di kantin, 4 melakukan keduanya. Siswa yang tidak keduanya adalah \u2026",
    ["8", "10", "12", "14", "16"],
    2,
    "Yang minimal satu cara = 12 + 10 \u2212 4 = 18. Sisanya 30 \u2212 18 = 12."
  ],
  [
    "Jika a > b dan b > c, maka hubungan a dan c adalah \u2026",
    ["a < c", "a = c", "a > c", "Tidak dapat ditentukan", "a \u2264 c"],
    2,
    "Sifat transitif pertidaksamaan: a > b > c berarti a > c."
  ],
  [
    "Sebuah dadu dan sekeping koin dilempar bersama. Banyak hasil yang mungkin adalah \u2026",
    ["8", "10", "12", "18", "36"],
    2,
    "Dadu 6 kemungkinan \xD7 koin 2 kemungkinan = 12 hasil."
  ]
]);
var KUANTITATIF_EXTRA = mk("Kuantitatif", [
  [
    "Jika 2x \u2212 5 = 11, nilai x adalah \u2026",
    ["6", "7", "8", "9", "16"],
    2,
    "2x = 16 \u2192 x = 8."
  ],
  [
    "Nilai dari (\u22123)\xB2 + 4 \xD7 (\u22122) adalah \u2026",
    ["\u221217", "1", "9", "17", "\u22121"],
    1,
    "9 + (\u22128) = 1."
  ],
  [
    "Bentuk sederhana dari 6x + 4y \u2212 2x + y adalah \u2026",
    ["4x + 5y", "8x + 5y", "4x + 3y", "8x + 3y", "4x \u2212 5y"],
    0,
    "Gabungkan suku sejenis: (6x\u22122x) + (4y+y) = 4x + 5y."
  ],
  [
    "Luas segitiga dengan alas 10 cm dan tinggi 6 cm adalah \u2026",
    ["16 cm\xB2", "30 cm\xB2", "60 cm\xB2", "32 cm\xB2", "15 cm\xB2"],
    1,
    "L = \xBD \xD7 10 \xD7 6 = 30 cm\xB2."
  ],
  [
    "Keliling lingkaran berjari-jari 14 cm (\u03C0 = 22/7) adalah \u2026",
    ["44 cm", "66 cm", "88 cm", "154 cm", "616 cm"],
    2,
    "K = 2\u03C0r = 2 \xD7 22/7 \xD7 14 = 88 cm."
  ],
  [
    "Jika f(x) = 3x \u2212 2 dan g(x) = x + 5, nilai (f\u2218g)(2) adalah \u2026",
    ["13", "19", "21", "25", "17"],
    1,
    "g(2) = 7, lalu f(7) = 3\xD77 \u2212 2 = 19."
  ],
  [
    "Invers dari f(x) = 2x + 6 adalah f\u207B\xB9(x) = \u2026",
    ["(x \u2212 6)/2", "(x + 6)/2", "2x \u2212 6", "x/2 + 6", "(6 \u2212 x)/2"],
    0,
    "y = 2x + 6 \u2192 x = (y \u2212 6)/2, jadi f\u207B\xB9(x) = (x \u2212 6)/2."
  ],
  [
    "Suku ke-15 barisan aritmetika 5, 9, 13, \u2026 adalah \u2026",
    ["57", "61", "65", "69", "53"],
    1,
    "a=5, b=4. U15 = 5 + 14\xD74 = 61."
  ],
  [
    "Rasio barisan geometri 3, 6, 12, 24, \u2026 adalah \u2026",
    ["2", "3", "4", "6", "12"],
    0,
    "Setiap suku dikali 2."
  ],
  [
    "Jumlah 6 suku pertama deret geometri 2 + 6 + 18 + \u2026 adalah \u2026",
    ["486", "728", "729", "242", "364"],
    1,
    "a=2, r=3. S6 = 2(3\u2076\u22121)/(3\u22121) = 3\u2076\u22121 = 728."
  ],
  [
    "Mean dari data 4, 6, 8, 10, 12 adalah \u2026",
    ["6", "7", "8", "9", "10"],
    2,
    "Jumlah 40 dibagi 5 = 8."
  ],
  [
    "Jangkauan (range) data 7, 3, 9, 5, 11, 4 adalah \u2026",
    ["6", "7", "8", "9", "11"],
    2,
    "Terbesar 11, terkecil 3, jangkauan = 8."
  ],
  [
    "Peluang mengambil kartu As dari setumpuk 52 kartu bridge adalah \u2026",
    ["1/52", "1/26", "1/13", "4/13", "1/4"],
    2,
    "Ada 4 As dari 52 kartu \u2192 4/52 = 1/13."
  ],
  [
    "Banyak cara menyusun 3 orang dari 5 orang dalam satu baris (urutan diperhatikan) adalah \u2026",
    ["10", "20", "60", "125", "15"],
    2,
    "Permutasi P(5,3) = 5 \xD7 4 \xD7 3 = 60."
  ],
  [
    "Banyak cara memilih 2 orang dari 6 orang tanpa memperhatikan urutan adalah \u2026",
    ["12", "15", "30", "36", "10"],
    1,
    "Kombinasi C(6,2) = 15."
  ],
  [
    "Persamaan garis dengan gradien 2 melalui titik (0, 3) adalah \u2026",
    ["y = 3x + 2", "y = 2x + 3", "y = 2x \u2212 3", "y = \u22122x + 3", "x = 2y + 3"],
    1,
    "Bentuk y = mx + c dengan m=2 dan c=3."
  ],
  [
    "Titik potong garis y = x + 4 dengan sumbu-x adalah \u2026",
    ["(4, 0)", "(0, 4)", "(\u22124, 0)", "(0, \u22124)", "(4, 4)"],
    2,
    "Di sumbu-x, y=0 \u2192 0 = x + 4 \u2192 x = \u22124."
  ],
  [
    "Nilai diskriminan persamaan x\xB2 + 4x + 4 = 0 adalah \u2026",
    ["0", "4", "8", "16", "\u221216"],
    0,
    "D = b\xB2 \u2212 4ac = 16 \u2212 16 = 0 (akar kembar)."
  ],
  [
    "Himpunan penyelesaian x\xB2 \u2212 9 = 0 adalah \u2026",
    ["{3}", "{\u22123}", "{\u22123, 3}", "{9}", "{\u22129, 9}"],
    2,
    "x\xB2 = 9 \u2192 x = 3 atau x = \u22123."
  ],
  [
    "Volume balok 8 cm \xD7 5 cm \xD7 4 cm adalah \u2026",
    ["80 cm\xB3", "120 cm\xB3", "160 cm\xB3", "200 cm\xB3", "17 cm\xB3"],
    2,
    "V = 8 \xD7 5 \xD7 4 = 160 cm\xB3."
  ],
  [
    "Luas permukaan kubus dengan rusuk 5 cm adalah \u2026",
    ["25 cm\xB2", "100 cm\xB2", "125 cm\xB2", "150 cm\xB2", "600 cm\xB2"],
    3,
    "6 \xD7 s\xB2 = 6 \xD7 25 = 150 cm\xB2."
  ],
  [
    "Jika tan \u03B8 = 1 dan \u03B8 sudut lancip, besar \u03B8 adalah \u2026",
    ["30\xB0", "45\xB0", "60\xB0", "90\xB0", "15\xB0"],
    1,
    "tan 45\xB0 = 1."
  ],
  [
    "Nilai \xB3log 27 adalah \u2026",
    ["2", "3", "9", "27", "1/3"],
    1,
    "3\xB3 = 27, jadi \xB3log 27 = 3."
  ],
  [
    "Sebuah barang dibeli Rp150.000 dan dijual dengan rugi 10%. Harga jualnya adalah \u2026",
    ["Rp120.000", "Rp130.000", "Rp135.000", "Rp140.000", "Rp165.000"],
    2,
    "Rugi Rp15.000, harga jual Rp135.000."
  ],
  [
    "Dua garis sejajar dipotong garis lain. Pasangan sudut sehadap besarnya \u2026",
    ["Berjumlah 90\xB0", "Berjumlah 180\xB0", "Sama besar", "Selalu lancip", "Selalu tumpul"],
    2,
    "Sudut sehadap pada garis sejajar sama besar."
  ]
]);
var LITERASI_EXTRA = [
  ...grp("Literasi", "Kota-kota besar mulai membangun jalur sepeda dan trotoar yang lebar. Kebijakan ini bukan sekadar gaya hidup: bersepeda dan berjalan kaki mengurangi kemacetan serta emisi. Data menunjukkan satu jalur bus yang terisi penuh dapat menggantikan ratusan mobil pribadi di jalan. Meski begitu, keberhasilan kebijakan ini bergantung pada keamanan dan kenyamanan pejalan kaki serta pesepeda.", [
    [
      "Gagasan utama teks tersebut adalah \u2026",
      ["Cara membangun trotoar", "Manfaat transportasi ramah lingkungan di kota", "Kemacetan di kota besar", "Harga sepeda yang mahal", "Kebijakan pemerintah daerah"],
      1,
      "Teks menekankan manfaat jalur sepeda/trotoar dan transportasi umum bagi kemacetan dan emisi."
    ],
    [
      "Menurut teks, keberhasilan kebijakan jalur sepeda bergantung pada \u2026",
      ["Harga sepeda", "Keamanan dan kenyamanan pengguna", "Jumlah mobil pribadi", "Lebar jalan raya", "Cuaca kota"],
      1,
      "Kalimat terakhir menyebut keamanan dan kenyamanan pejalan kaki serta pesepeda."
    ],
    [
      "Kata \u201Cemisi\u201D dalam teks berkaitan dengan \u2026",
      ["Buangan gas kendaraan", "Suara klakson", "Lampu jalan", "Aspal jalan", "Parkir kendaraan"],
      0,
      "Emisi adalah buangan gas dari kendaraan bermotor."
    ]
  ]),
  ...grp("Literasi", "Tidur yang cukup membantu otak menyimpan ingatan. Saat tidur, otak mengulang dan memperkuat informasi yang dipelajari pada siang hari. Remaja yang tidur kurang dari enam jam cenderung lebih sulit berkonsentrasi di kelas. Karena itu, belajar hingga larut malam tanpa tidur cukup justru dapat menurunkan hasil belajar.", [
    [
      "Simpulan teks tersebut adalah \u2026",
      ["Belajar semalaman paling efektif", "Tidur cukup penting untuk ingatan dan konsentrasi", "Remaja tidak perlu tidur lama", "Otak berhenti bekerja saat tidur", "Konsentrasi tidak berhubungan dengan tidur"],
      1,
      "Teks menjelaskan tidur memperkuat ingatan; kurang tidur menurunkan konsentrasi dan hasil belajar."
    ],
    [
      "Hubungan sebab-akibat dalam teks adalah \u2026",
      ["Kurang tidur menyebabkan sulit berkonsentrasi", "Konsentrasi menyebabkan tidur lama", "Belajar menyebabkan kantuk", "Ingatan menyebabkan remaja tidur", "Kelas menyebabkan kurang tidur"],
      0,
      "Remaja yang tidur kurang dari enam jam cenderung sulit berkonsentrasi."
    ],
    [
      "Kata \u201Ccenderung\u201D dalam teks berarti \u2026",
      ["Pasti selalu", "Memiliki kecenderungan", "Tidak pernah", "Dilarang", "Terpaksa"],
      1,
      "Cenderung berarti mempunyai kecenderungan ke arah tertentu."
    ]
  ]),
  ...grp("Literasi", "Photosynthesis is the process by which green plants make their own food using sunlight, water, and carbon dioxide. As a result, oxygen is released into the air. Almost all life on Earth depends on this process, either directly or indirectly.", [
    [
      "What does photosynthesis produce besides food for plants?",
      ["Carbon dioxide", "Oxygen", "Sunlight", "Water", "Soil"],
      1,
      "The text says oxygen is released into the air."
    ],
    [
      "The word \u201Cdepends on\u201D is closest in meaning to \u2026",
      ["relies on", "looks at", "runs from", "waits for", "competes with"],
      0,
      "Depend on means rely on."
    ],
    [
      "Which statement is true according to the text?",
      ["Only animals need photosynthesis", "Plants need sunlight, water, and carbon dioxide", "Oxygen is used up by photosynthesis", "Life on Earth does not need plants", "Photosynthesis happens only at night"],
      1,
      "Plants use sunlight, water, and carbon dioxide in photosynthesis."
    ]
  ]),
  ...grp("Literasi", "Wayang kulit telah diakui UNESCO sebagai warisan budaya dunia. Pertunjukan wayang tidak hanya hiburan; dalang menyampaikan nilai moral, kritik sosial, dan ajaran kehidupan melalui cerita. Di era digital, pertunjukan wayang disiarkan langsung melalui internet sehingga penonton muda dapat mengikutinya dari mana saja. Tradisi pun bertahan dengan cara baru.", [
    [
      "Fungsi wayang selain hiburan menurut teks adalah \u2026",
      ["Menjual produk", "Menyampaikan nilai moral dan kritik sosial", "Menggantikan sekolah", "Mengatur pemerintahan", "Menentukan harga pasar"],
      1,
      "Dalang menyampaikan nilai moral, kritik sosial, dan ajaran kehidupan."
    ],
    [
      "Cara tradisi wayang bertahan di era digital adalah \u2026",
      ["Dilarang disiarkan", "Disiarkan langsung melalui internet", "Hanya ditonton orang tua", "Diganti film animasi", "Dipentaskan tanpa dalang"],
      1,
      "Siaran langsung internet membuat penonton muda dapat mengikuti dari mana saja."
    ],
    [
      "Kata \u201Cbertahan\u201D dalam teks berarti \u2026",
      ["Berubah total", "Tetap ada dan lestari", "Berhenti", "Berpindah tempat", "Bertambah mahal"],
      1,
      "Bertahan berarti tetap ada meskipun zaman berubah."
    ]
  ]),
  ...grp("Literasi", "Air tanah di kota besar terus menurun karena pengambilan yang melebihi pengisian alaminya. Sumur warga harus digali semakin dalam, dan sebagian wilayah mengalami penurunan permukaan tanah. Menanam pohon, membuat sumur resapan, dan menghemat air adalah langkah yang dapat dilakukan warga. Tanpa perubahan, krisis air bersih hanya soal waktu.", [
    [
      "Penyebab menurunnya air tanah menurut teks adalah \u2026",
      ["Hujan terlalu banyak", "Pengambilan melebihi pengisian alami", "Pohon terlalu rimbun", "Sumur resapan terlalu banyak", "Warga menghemat air"],
      1,
      "Pengambilan air tanah melebihi kemampuan alam mengisinya kembali."
    ],
    [
      "Dampak penurunan air tanah yang disebut teks adalah \u2026",
      ["Banjir setiap hari", "Sumur makin dalam dan permukaan tanah menurun", "Air menjadi asin di semua tempat", "Pohon tumbuh lebih cepat", "Harga tanah naik"],
      1,
      "Teks menyebut sumur digali semakin dalam dan penurunan permukaan tanah."
    ],
    [
      "Sikap penulis pada kalimat terakhir menunjukkan \u2026",
      ["Optimisme tanpa syarat", "Peringatan akan krisis jika tidak berubah", "Penolakan terhadap sumur resapan", "Keraguan pada data", "Ajakan menggali sumur lebih dalam"],
      1,
      "\u201CKrisis air bersih hanya soal waktu\u201D adalah peringatan."
    ],
    [
      "Langkah warga yang disarankan teks adalah \u2026",
      ["Menggali sumur sedalam mungkin", "Menanam pohon, membuat sumur resapan, menghemat air", "Membeli air setiap hari", "Menutup semua sumur", "Pindah dari kota"],
      1,
      "Ketiga langkah itu disebut eksplisit dalam teks."
    ]
  ]),
  ...grp("Literasi", "Many people believe that talent is the key to success. However, research on musicians and athletes shows that deliberate practice matters more. Experts are not simply born; they are made through years of focused training and feedback.", [
    [
      "What is the main idea of the text?",
      ["Talent is everything", "Deliberate practice matters more than talent", "Musicians are born talented", "Training is useless", "Feedback should be avoided"],
      1,
      "Research shows deliberate practice matters more than talent."
    ],
    [
      "The word \u201Cdeliberate\u201D is closest in meaning to \u2026",
      ["careless", "intentional and focused", "quick", "easy", "natural"],
      1,
      "Deliberate practice is intentional, focused training."
    ],
    [
      "According to the text, experts are made through \u2026",
      ["luck only", "years of focused training and feedback", "expensive equipment", "avoiding practice", "natural talent alone"],
      1,
      "Experts are made through years of focused training and feedback."
    ]
  ]),
  ...grp("Literasi", "Petani mulai memakai aplikasi cuaca untuk menentukan waktu tanam dan panen. Informasi hujan dan suhu membantu mereka mengurangi risiko gagal panen. Namun, tidak semua petani memiliki ponsel pintar dan akses internet yang stabil. Pelatihan dan pendampingan menjadi kunci agar teknologi benar-benar bermanfaat bagi semua petani.", [
    [
      "Manfaat aplikasi cuaca bagi petani adalah \u2026",
      ["Menentukan harga jual", "Membantu menentukan waktu tanam dan panen", "Menggantikan pupuk", "Mengusir hama", "Membeli lahan"],
      1,
      "Informasi cuaca membantu menentukan waktu tanam dan panen."
    ],
    [
      "Kendala pemanfaatan teknologi oleh petani menurut teks adalah \u2026",
      ["Tidak ada aplikasi cuaca", "Sebagian petani belum punya ponsel pintar dan internet stabil", "Cuaca tidak bisa diprediksi sama sekali", "Petani menolak semua teknologi", "Harga panen turun"],
      1,
      "Teks menyebut keterbatasan ponsel pintar dan akses internet."
    ],
    [
      "Kata \u201Cpendampingan\u201D dalam teks berarti \u2026",
      ["Pengawasan ketat", "Bimbingan yang menyertai proses belajar", "Pemberian uang", "Penggantian pekerjaan", "Penjualan aplikasi"],
      1,
      "Pendampingan adalah bimbingan selama proses berlangsung."
    ]
  ]),
  ...grp("Literasi", "Sebuah perpustakaan keliling mengunjungi desa-desa yang jauh dari kota setiap pekan. Anak-anak dapat meminjam buku cerita dan buku pelajaran secara gratis. Kehadiran perpustakaan ini membuat minat baca anak meningkat; beberapa anak bahkan mulai menulis cerita mereka sendiri. Buku yang semula langka kini menjadi teman sehari-hari.", [
    [
      "Tujuan perpustakaan keliling dalam teks adalah \u2026",
      ["Menjual buku murah", "Mendekatkan buku kepada anak di desa jauh dari kota", "Mengumpulkan buku lama", "Menggantikan guru", "Membuka toko buku"],
      1,
      "Perpustakaan keliling mengunjungi desa jauh agar anak dapat meminjam buku gratis."
    ],
    [
      "Dampak kehadiran perpustakaan keliling adalah \u2026",
      ["Anak berhenti sekolah", "Minat baca meningkat dan anak mulai menulis cerita", "Buku menjadi langka", "Anak hanya bermain", "Desa menjadi kota"],
      1,
      "Minat baca meningkat; beberapa anak menulis cerita sendiri."
    ],
    [
      "Frasa \u201Cteman sehari-hari\u201D dalam teks bermakna \u2026",
      ["Buku selalu dibeli", "Buku menjadi bagian kebiasaan harian anak", "Anak berteman dengan penjaga perpustakaan", "Buku tidak pernah dikembalikan", "Perpustakaan tinggal di desa"],
      1,
      "Buku kini akrab dan menjadi kebiasaan sehari-hari anak."
    ]
  ])
];
var take = (bank, from, count) => bank.slice(from, from + count);
var EXAMS = {
  "cpns-gratis": {
    track: "cpns",
    durationMin: 30,
    questions: [...take(TWK, 0, 8), ...take(TIU, 0, 8), ...take(TKP, 0, 8)],
    targets: { TWK: 65 / 150, TIU: 80 / 175, TKP: 166 / 225 }
  },
  "cpns-premium": {
    track: "cpns",
    durationMin: 100,
    questions: [
      ...take([...TWK, ...TWK_EXTRA], 8, 30),
      ...take([...TIU, ...TIU_EXTRA], 8, 35),
      ...take([...TKP, ...TKP_EXTRA], 8, 45)
    ],
    targets: { TWK: 65 / 150, TIU: 80 / 175, TKP: 166 / 225 }
  },
  ...Object.fromEntries([2, 3, 4, 5].map((paket) => {
    const extra = cpnsExtraRaws(paket);
    return [
      `cpns-paket-${paket}`,
      {
        track: "cpns",
        durationMin: 100,
        questions: [...mk("TWK", extra.twk), ...mk("TIU", extra.tiu), ...tkp(extra.tkp)],
        targets: { TWK: 65 / 150, TIU: 80 / 175, TKP: 166 / 225 }
      }
    ];
  })),
  "snbt-gratis": {
    track: "snbt",
    durationMin: 35,
    questions: [
      ...take(PU, 0, 8),
      ...take(KUANTITATIF, 0, 8),
      ...take(LITERASI, 0, 8)
    ]
  },
  "snbt-premium": {
    track: "snbt",
    durationMin: 120,
    questions: [
      ...take([...PU, ...PU_EXTRA], 8, 40),
      ...take([...KUANTITATIF, ...KUANTITATIF_EXTRA], 8, 40),
      ...take([...LITERASI, ...LITERASI_EXTRA], 8, 40)
    ]
  }
};
var BANK_COUNTS = {
  TWK: TWK.length + TWK_EXTRA.length,
  TIU: TIU.length + TIU_EXTRA.length,
  TKP: TKP.length + TKP_EXTRA.length,
  PU: PU.length + PU_EXTRA.length,
  KUANTITATIF: KUANTITATIF.length + KUANTITATIF_EXTRA.length,
  LITERASI: LITERASI.length + LITERASI_EXTRA.length
};

// src/belajar-cpns.ts
var CPNS_EXTRA_INTRO = {
  twk: "Di halaman ini materinya diperluas jauh lebih dalam: Empat Konsensus Kebangsaan, isi tiap alinea Pembukaan UUD 1945, HAM, lembaga negara, Bahasa Indonesia, sampai strategi mencapai passing grade 65 dengan aman. Setiap bagian dilengkapi contoh soal yang bisa kamu jawab dulu sebelum melihat pembahasannya.",
  tiu: "Di halaman ini materinya diperluas jauh lebih dalam: penalaran analitis, berhitung cepat, deret lanjutan, perbandingan dan KPK/FPB, soal cerita, figural, sampai strategi waktu agar passing grade 80 tercapai dengan aman. Setiap bagian dilengkapi contoh soal yang bisa kamu jawab dulu sebelum melihat pembahasannya.",
  tkp: "TKP adalah subtes terbesar SKD (45 soal, nilai maksimal 225) dan passing grade-nya paling tinggi secara persentase, jadi subtes ini sangat menentukan. Di halaman ini tiap aspek dibahas lebih dalam dengan contoh situasi, cara membedakan jawaban berbobot 4 dan 5, jebakan umum, dan strategi waktunya."
};
var CPNS_EXTRA_TOPICS = {
  twk: [
    "Empat Konsensus Kebangsaan sebagai satu kesatuan",
    "Pembukaan UUD 1945: isi keempat alinea",
    "HAM Pasal 28A\u201328J & kewajiban warga negara",
    "Lembaga negara: Mahkamah Konstitusi vs Mahkamah Agung",
    "Pasal 33 & 34: perekonomian dan kesejahteraan sosial",
    "Bahasa Indonesia: kata baku & kalimat efektif dasar",
    "Sejarah pergerakan: Sumpah Pemuda, BPUPKI, PPKI, Proklamasi",
    "Nasionalisme dalam soal situasi: bangsa di atas golongan",
    "Integritas dalam soal situasi: gratifikasi & titip absen",
    "Bela negara masa kini: hoaks, persatuan, ruang digital",
    "Wawasan Nusantara & negara kepulauan",
    "Strategi TWK: target skor aman & jebakan opsi"
  ],
  tiu: [
    "Verbal analitis: urutan, posisi, dan jadwal",
    "Verbal induktif: menarik kesimpulan dari pola/data",
    "Verbal: analogi kata, sinonim, antonim, pengelompokan",
    "Berhitung cepat: persen, pecahan, pangkat, akar, estimasi",
    "Deret lanjutan: selang-seling & operasi bergantian",
    "Deret kuadrat/kubik dan selisih bertingkat",
    "KPK & FPB dalam soal cerita",
    "Aritmetika sosial: diskon bertingkat, untung, rugi",
    "Soal cerita: jarak, kecepatan, waktu, berpapasan",
    "Figural: matriks 3\xD73 dan ketidaksamaan gambar",
    "Strategi TIU: target skor aman, aturan melewati soal sulit"
  ],
  tkp: [
    "Pelayanan publik mendalam: antrean, berkas, warga marah",
    "Jejaring kerja mendalam: relasi, ide berbeda, konflik tim",
    "Sosial budaya mendalam: adat setempat & adaptasi",
    "TIK mendalam: sistem baru, keamanan data, hoaks",
    "Profesionalisme mendalam: target, kesalahan, disiplin",
    "Anti radikalisme mendalam: hasutan & jalur resmi",
    "Integritas: gratifikasi, pungli, titip absen",
    "Membedakan jawaban berbobot 4 dan 5",
    "Mengeliminasi opsi berbobot 1\u20132 dengan cepat",
    "Strategi waktu TKP & target rata-rata bobot",
    "Jebakan TKP: terlalu kaku vs melanggar aturan"
  ]
};
var CPNS_EXTRA_TIPS = {
  twk: [
    "Target aman latihan TWK: 17\u201318 jawaban benar (skor 85\u201390), jauh di atas passing grade 65 yang setara 13 benar.",
    "Soal situasi TWK: coret opsi yang menguntungkan diri sendiri atau golongan tertentu lebih dulu.",
    "Tanggal yang sering tertukar: 1 Juni 1945 (pidato Soekarno), 22 Juni 1945 (Piagam Jakarta), 18 Agustus 1945 (Pancasila disahkan PPKI)."
  ],
  tiu: [
    "Target aman latihan TIU: 20\u201322 jawaban benar (skor 100\u2013110), di atas passing grade 80 yang setara 16 benar.",
    "Aturan lewati: bila satu soal TIU belum ketemu jalannya setelah sekitar 90 detik, tandai dan lanjut \u2014 kembali lagi bila waktu tersisa.",
    "Salah dan kosong sama-sama 0 di TIU, jadi di akhir waktu isi tebakan terbaikmu untuk soal yang masih kosong."
  ],
  tkp: [
    "Target aman latihan TKP: skor 185\u2013200, artinya rata-rata bobot sekitar 4,1\u20134,4 per soal.",
    "Cara cepat: coret opsi pasif/menyalahkan orang lain (bobot 1\u20132), lalu pilih yang paling proaktif dan tetap sesuai aturan (bobot 5).",
    "TKP tidak butuh hitungan, jadi kerjakan dengan ritme cepat dan jangan menghabiskan waktu ujian di sini."
  ]
};
var CPNS_EXTRA_SECTIONS = {
  twk: [
    {
      heading: "Empat Konsensus Kebangsaan: peta besar TWK",
      body: "Kisi-kisi CPNS 2026 memakai istilah Empat Konsensus Kebangsaan untuk empat hal yang menjadi kesepakatan dasar bangsa: Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika. Istilah ini menggantikan sebutan lama Pilar Negara. Hampir semua soal TWK bisa dipetakan ke salah satu dari empat ini, ditambah Nasionalisme, Integritas, Bela Negara, dan Bahasa Indonesia. Kalau kamu tahu soal sedang menguji konsensus yang mana, opsi pengecoh biasanya langsung terlihat.",
      points: [
        "Pancasila = dasar negara dan pandangan hidup bangsa.",
        "UUD NRI 1945 = hukum dasar tertulis; Pembukaannya memuat rumusan Pancasila.",
        "NKRI = bentuk negara kesatuan berbentuk republik dan negara kepulauan.",
        "Bhinneka Tunggal Ika = semboyan persatuan dalam keberagaman, dari Kakawin Sutasoma karya Mpu Tantular.",
        "Soal yang menyebut perbedaan suku, agama, budaya hampir selalu mengarah ke Bhinneka Tunggal Ika atau sila ke-3."
      ],
      traps: [
        "Menjawab Pancasila untuk semua soal kebangsaan, padahal soal menanyakan bentuk negara (NKRI) atau semboyan (Bhinneka Tunggal Ika).",
        "Tertukar istilah lama Pilar Negara dengan istilah resmi kisi-kisi 2026, Empat Konsensus Kebangsaan."
      ],
      examples: [
        {
          question: "Dalam kisi-kisi SKD CPNS 2026, Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika disebut sebagai \u2026",
          options: [
            "Pilar Negara",
            "Empat Konsensus Kebangsaan",
            "Empat Pilar Kebangsaan",
            "Dasar Negara",
            "Wawasan Nusantara"
          ],
          answerIndex: 1,
          explanation: "Langkahnya: ingat istilah resmi terbaru. Kisi-kisi 2026 (KepmenPANRB No. 674 Tahun 2026) mengganti istilah lama Pilar Negara menjadi Empat Konsensus Kebangsaan. Opsi A dan C adalah istilah lama/pengecoh, D hanya merujuk Pancasila, E adalah cara pandang bangsa tentang wilayahnya."
        }
      ],
      sync: "Pemetaan empat konsensus ini membantu menjawab soal TWK tryout yang menanyakan dasar negara, bentuk negara, dan semboyan secara bergantian."
    },
    {
      heading: "Pancasila mendalam: sejarah rumusan dan pengamalan",
      body: "Rumusan Pancasila mengalami perjalanan: pidato Soekarno 1 Juni 1945 (diperingati sebagai Hari Lahir Pancasila), Piagam Jakarta 22 Juni 1945, lalu rumusan resmi yang disahkan PPKI pada 18 Agustus 1945 dan tercantum dalam Pembukaan UUD 1945 alinea keempat. Soal pengamalan sila bekerja dengan kata kunci: ketuhanan dan toleransi beragama (sila 1), kemanusiaan dan keadilan terhadap sesama (sila 2), persatuan dan kepentingan bangsa (sila 3), musyawarah dan perwakilan (sila 4), keadilan sosial dan kesejahteraan bersama (sila 5).",
      points: [
        "Lambang tiap sila: bintang, rantai, pohon beringin, kepala banteng, padi dan kapas.",
        "Sila ke-4 menekankan musyawarah untuk mufakat dan hikmat kebijaksanaan dalam perwakilan.",
        "Sila ke-5 menekankan keadilan sosial: pemerataan, kesejahteraan, dan tidak bergaya hidup mewah berlebihan.",
        "Jika dua sila terasa cocok, pilih yang kata kuncinya paling spesifik disebut dalam soal."
      ],
      traps: [
        "Tertukar 1 Juni (pidato), 22 Juni (Piagam Jakarta), dan 18 Agustus (disahkan PPKI).",
        "Memilih sila ke-2 untuk soal toleransi beragama, padahal kata kuncinya ketuhanan (sila ke-1)."
      ],
      examples: [
        {
          question: "Warga sebuah kampung yang berbeda-beda agama saling menjaga keamanan dan ketenangan saat tetangganya menjalankan ibadah. Perilaku tersebut terutama mencerminkan pengamalan Pancasila sila \u2026",
          options: ["Kesatu", "Kedua", "Ketiga", "Keempat", "Kelima"],
          answerIndex: 0,
          explanation: "Cari kata kuncinya: berbeda agama dan ibadah. Itu wilayah ketuhanan dan toleransi beragama, yaitu sila kesatu (Ketuhanan Yang Maha Esa). Sila kedua tentang kemanusiaan secara umum, sila ketiga persatuan, sila keempat musyawarah, sila kelima keadilan sosial."
        }
      ],
      sync: "Soal pengamalan sila dengan pola kata kunci seperti ini adalah tipe TWK yang paling sering muncul di tryout gratis maupun Paket 1\u20135."
    },
    {
      heading: "Pembukaan UUD 1945: isi keempat alinea",
      body: "Pembukaan UUD 1945 terdiri dari empat alinea dan tidak ikut diubah dalam amandemen. Alinea pertama menyatakan kemerdekaan adalah hak segala bangsa dan penjajahan harus dihapuskan. Alinea kedua menceritakan perjuangan kemerdekaan dan cita-cita negara yang merdeka, bersatu, berdaulat, adil, dan makmur. Alinea ketiga adalah pernyataan kemerdekaan atas berkat rahmat Allah Yang Maha Kuasa. Alinea keempat memuat tujuan negara dan rumusan Pancasila sebagai dasar negara.",
      points: [
        "Tujuan negara di alinea keempat: melindungi segenap bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia.",
        "Rumusan resmi Pancasila ada di alinea keempat Pembukaan.",
        "Amandemen UUD dilakukan 4 kali (1999, 2000, 2001, 2002) dan hanya mengubah batang tubuh, bukan Pembukaan."
      ],
      traps: [
        "Mengira pernyataan kemerdekaan ada di alinea pertama, padahal alinea pertama berisi prinsip kemerdekaan hak segala bangsa.",
        "Menyebut tujuan negara berasal dari batang tubuh, padahal ada di alinea keempat Pembukaan."
      ],
      examples: [
        {
          question: "Pernyataan kemerdekaan Indonesia atas berkat rahmat Allah Yang Maha Kuasa tercantum dalam Pembukaan UUD 1945 alinea \u2026",
          options: ["Kesatu", "Kedua", "Ketiga", "Keempat", "Kelima"],
          answerIndex: 2,
          explanation: "Urutkan isinya: alinea 1 prinsip kemerdekaan, alinea 2 perjuangan dan cita-cita, alinea 3 pernyataan kemerdekaan atas berkat rahmat Allah, alinea 4 tujuan negara dan Pancasila. Pembukaan hanya punya empat alinea, jadi opsi kelima pasti salah."
        }
      ],
      sync: "Soal alinea Pembukaan dan tujuan negara muncul sebagai soal fakta TWK di tryout; hafalkan urutan 1\u20134 di atas."
    },
    {
      heading: "HAM dan kewajiban warga negara",
      body: "Hak asasi manusia diatur dalam Pasal 28A sampai 28J UUD 1945, hasil amandemen. Di sisi lain, warga negara juga punya kewajiban: Pasal 27 tentang hak dan kewajiban warga negara, Pasal 30 tentang usaha pertahanan dan keamanan negara, dan Pasal 29 ayat (2) menjamin kemerdekaan tiap penduduk untuk memeluk agamanya dan beribadat menurut agama dan kepercayaannya. Soal TWK sering menguji keseimbangan hak dan kewajiban: hak seseorang berhenti ketika melanggar hak orang lain dan aturan.",
      points: [
        "Pasal 28A\u201328J = rumpun pasal HAM.",
        "Pasal 29 ayat (2) = jaminan kemerdekaan beragama.",
        "Pasal 30 = pertahanan dan keamanan negara, hak dan kewajiban warga ikut serta di dalamnya.",
        "Pasal 26 mengatur siapa yang menjadi warga negara; Pasal 25A menegaskan Indonesia negara kepulauan."
      ],
      traps: [
        "Menganggap kebebasan berpendapat boleh dipakai untuk menyebar kebencian atau hoaks tanpa batas.",
        "Tertukar Pasal 29 (agama) dengan Pasal 30 (pertahanan) dan Pasal 31 (pendidikan)."
      ],
      examples: [
        {
          question: "Jaminan negara atas kemerdekaan tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agama dan kepercayaannya diatur dalam UUD 1945 Pasal \u2026",
          options: ["27", "29 ayat (2)", "30", "31", "33"],
          answerIndex: 1,
          explanation: "Petakan pasalnya: 27 hak-kewajiban warga negara, 29 agama (ayat 2 jaminan kemerdekaan beragama), 30 pertahanan, 31 pendidikan, 33 perekonomian. Kata kunci agama langsung mengarah ke Pasal 29 ayat (2)."
        }
      ],
      sync: "Pasal-pasal kunci ini persis daftar yang berulang ditanyakan di soal TWK tryout; buat kartu hafalan kecil untuk pasal 25A\u201337."
    },
    {
      heading: "Lembaga negara: MK, MA, dan pembagian kekuasaan",
      body: "Indonesia membagi kekuasaan agar tidak terpusat pada satu pihak. Yang paling sering tertukar adalah Mahkamah Konstitusi (MK) dan Mahkamah Agung (MA): MK menguji undang-undang terhadap UUD 1945, sedangkan MA menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang. Presiden memegang kekuasaan pemerintahan, DPR memegang kekuasaan membentuk undang-undang bersama Presiden, dan MPR berwenang mengubah dan menetapkan UUD.",
      points: [
        "MK: uji undang-undang terhadap UUD (Pasal 24C).",
        "MA: uji peraturan di bawah undang-undang terhadap undang-undang.",
        "Perubahan UUD diatur Pasal 37 dan dilakukan MPR.",
        "Pasal 1 ayat (2): kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD; ayat (3): Indonesia negara hukum."
      ],
      traps: [
        "Menjawab MA untuk pengujian undang-undang terhadap UUD, padahal itu kewenangan MK.",
        "Mengira Pembukaan UUD bisa diamandemen seperti pasal-pasal batang tubuh."
      ],
      examples: [
        {
          question: "Sebuah undang-undang diduga bertentangan dengan UUD 1945. Lembaga yang berwenang menguji undang-undang tersebut adalah \u2026",
          options: [
            "Mahkamah Agung",
            "Mahkamah Konstitusi",
            "Dewan Perwakilan Rakyat",
            "Majelis Permusyawaratan Rakyat",
            "Komisi Yudisial"
          ],
          answerIndex: 1,
          explanation: "Kata kuncinya: undang-undang diuji terhadap UUD. Itu kewenangan Mahkamah Konstitusi. Mahkamah Agung menguji peraturan di bawah undang-undang, DPR membentuk undang-undang, MPR mengubah UUD."
        }
      ],
      sync: "Perbandingan MK vs MA adalah soal TWK klasik di tryout; ingat pasangan ujiannya: MK\u2013UUD, MA\u2013undang-undang."
    },
    {
      heading: "Pasal 33 dan 34: ekonomi dan kesejahteraan",
      body: "Pasal 33 mengatur perekonomian: cabang-cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak dikuasai oleh negara, dan bumi, air, serta kekayaan alam yang terkandung di dalamnya dikuasai oleh negara untuk sebesar-besar kemakmuran rakyat. Pasal 34 mengatur kesejahteraan sosial, termasuk fakir miskin dan anak-anak terlantar dipelihara oleh negara. Soal situasi ekonomi kerakyatan, koperasi, dan penguasaan sumber daya alam hampir selalu mengarah ke dua pasal ini.",
      points: [
        "Pasal 33: perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan.",
        "Sumber daya alam dikuasai negara untuk sebesar-besar kemakmuran rakyat, bukan untuk segelintir pihak.",
        "Pasal 34: fakir miskin dan anak terlantar dipelihara negara; negara mengembangkan sistem jaminan sosial.",
        "Anggaran pendidikan minimal 20% APBN/APBD ada di Pasal 31 ayat (4), jangan tertukar dengan Pasal 34."
      ],
      traps: [
        "Menjawab Pasal 31 untuk soal kesejahteraan sosial, padahal Pasal 31 tentang pendidikan.",
        "Menganggap penguasaan negara atas sumber daya alam berarti negara boleh mengabaikan kemakmuran rakyat."
      ],
      examples: [
        {
          question: "Ketentuan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara untuk sebesar-besar kemakmuran rakyat terdapat dalam UUD 1945 Pasal \u2026",
          options: ["30", "31", "33", "34", "37"],
          answerIndex: 2,
          explanation: "Kata kuncinya kekayaan alam dan kemakmuran rakyat: itu Pasal 33 tentang perekonomian. Pasal 34 tentang kesejahteraan sosial, 31 pendidikan, 30 pertahanan, 37 perubahan UUD."
        }
      ],
      sync: "Soal pasal ekonomi dan kesejahteraan muncul bergantian dengan soal pendidikan di TWK tryout; bedakan 31, 33, dan 34."
    },
    {
      heading: "Bahasa Indonesia sebagai komponen TWK",
      body: "Bahasa Indonesia adalah salah satu dari lima komponen TWK: memahami dan menggunakan Bahasa Indonesia sebagai bahasa nasional dan bahasa negara. Bahasa nasional lahir dari Sumpah Pemuda 28 Oktober 1928 (satu tanah air, satu bangsa, satu bahasa), sedangkan bahasa negara berarti bahasa resmi kenegaraan. Soal biasanya menanyakan kata baku, kalimat efektif, dan fungsi bahasa Indonesia sebagai pemersatu bangsa yang beragam.",
      points: [
        "Sumpah Pemuda: satu tanah air, satu bangsa, satu bahasa \u2014 bahasa Indonesia.",
        "Kata baku yang sering keliru: aktivitas (bukan aktifitas), praktik (bukan praktek), risiko, analisis, izin, jadwal.",
        "Kalimat efektif punya subjek dan predikat jelas serta hemat kata.",
        "Bahasa Indonesia berfungsi sebagai pemersatu dan identitas nasional."
      ],
      traps: [
        "Memilih bentuk tidak baku yang terasa lebih familiar, seperti aktifitas atau praktek.",
        "Kalimat yang diawali kata depan (bagi, dalam, menurut) di depan subjek sehingga kehilangan subjek."
      ],
      examples: [
        {
          question: "Pasangan kata yang keduanya merupakan kata baku adalah \u2026",
          options: [
            "aktifitas dan praktek",
            "aktivitas dan praktik",
            "aktivitas dan praktek",
            "aktifitas dan praktik",
            "aktipitas dan praktik"
          ],
          answerIndex: 1,
          explanation: "Uji satu per satu: bentuk baku adalah aktivitas (dengan v) dan praktik (tanpa e). Hanya opsi B yang keduanya baku; opsi lain mencampur bentuk tidak baku."
        }
      ],
      sync: "Komponen Bahasa Indonesia di TWK tryout menanyakan kata baku dan kalimat efektif dasar seperti contoh ini."
    },
    {
      heading: "Strategi TWK: target skor, jebakan, dan cara latihan",
      body: "Passing grade TWK adalah 65 dari nilai maksimal 150, setara 13 jawaban benar dari 30 soal. Itu batas minimum, bukan target yang aman. Untuk latihan, bidik 17\u201318 benar (skor 85\u201390) agar ada cadangan bila soal aslinya lebih sulit. TWK paling cepat naik nilainya lewat dua jalur: hafalan pasal/tanggal kunci dan latihan soal situasi dengan kata kunci. Kerjakan soal fakta yang kamu tahu lebih dulu, lalu soal situasi; jangan menghabiskan waktu menebak satu pasal yang lupa.",
      points: [
        "13 benar = tepat passing grade 65; 17\u201318 benar = target aman latihan.",
        "Buat daftar pasal kunci (1, 25A, 26, 27, 28A\u201328J, 29, 30, 31, 33, 34, 37) dan baca ulang berkala.",
        "Soal situasi: utamakan kepentingan bangsa, persatuan, dan kejujuran; coret opsi egois/golongan.",
        "Salah dan kosong sama-sama 0, jadi jangan sisakan soal TWK kosong di akhir waktu."
      ],
      traps: [
        "Opsi yang benar secara fakta tetapi tidak menjawab inti pertanyaan.",
        "Kata mutlak seperti selalu, pasti, tidak pernah pada opsi yang tidak didukung soal.",
        "Hanya menghafal bunyi sila tanpa latihan soal pengamalan/situasi."
      ],
      examples: [
        {
          question: "Seorang pejabat lebih mengutamakan kepentingan kelompoknya daripada kepentingan bangsa dalam mengambil keputusan. Sikap tersebut bertentangan terutama dengan nilai \u2026",
          options: [
            "Nasionalisme",
            "Profesionalisme",
            "Teknologi informasi",
            "Pelayanan publik",
            "Sosial budaya"
          ],
          answerIndex: 0,
          explanation: "Kata kuncinya: kepentingan kelompok di atas kepentingan bangsa. Nasionalisme berarti cinta tanah air dan mengutamakan kepentingan bangsa di atas kepentingan pribadi atau golongan, jadi itulah nilai yang dilanggar. Opsi lain adalah aspek TKP, pengecoh lintas subtes."
        }
      ],
      sync: "Gunakan hasil tryout Paket 1\u20135 untuk melihat TWK-mu sudah di atas 17 benar atau belum; bila belum, ulangi bagian pasal kunci dan pengamalan sila di halaman ini."
    }
  ]
};
CPNS_EXTRA_SECTIONS.tiu = [
  {
    heading: "Verbal analitis: urutan, posisi, dan jadwal",
    body: "Penalaran analitis memberi sekumpulan syarat lalu menanyakan urutan, posisi, atau jadwal yang mungkin. Cara tercepat bukan menebak, melainkan membuat coretan urutan: tulis posisi 1 sampai terakhir, masukkan syarat yang paling pasti dulu (misalnya paling depan/paling belakang), lalu coret kemungkinan yang dilarang syarat lain. Satu opsi cukup gugur bila melanggar satu syarat saja.",
    points: [
      "Syarat mutlak (paling depan, tepat di belakang) dimasukkan pertama.",
      "Syarat relatif (di depan, sebelum, sesudah) dipakai untuk mengeliminasi opsi.",
      "Uji tiap opsi terhadap semua syarat; yang lolos semua adalah jawaban.",
      "Jangan memakai pengetahuan di luar syarat yang diberikan soal."
    ],
    traps: [
      "Menukar arti tepat di belakang dengan sekadar di belakang (tidak harus bersebelahan).",
      "Berhenti setelah menemukan opsi yang memenuhi satu syarat, tanpa menguji syarat lainnya."
    ],
    examples: [
      {
        question: "Empat orang antre: Dita paling depan, Andi tepat di belakang Dita, Budi di belakang Andi, dan Citra paling belakang. Siapa yang berada di urutan ketiga?",
        options: ["Andi", "Budi", "Citra", "Dita", "Tidak dapat ditentukan"],
        answerIndex: 1,
        explanation: "Susun dari syarat pasti: posisi 1 Dita, posisi 2 Andi (tepat di belakang Dita), posisi 4 Citra (paling belakang). Sisa posisi 3 untuk Budi, yang juga memenuhi syarat di belakang Andi. Jadi urutan ketiga adalah Budi."
      }
    ],
    sync: "Soal urutan dan posisi adalah bagian verbal analitis TIU di tryout; coretan posisi membuat soal ini selesai tanpa menebak."
  },
  {
    heading: "Verbal induktif: kesimpulan dari pola dan data",
    body: "Penalaran induktif menarik kesimpulan umum dari contoh atau data. Kesimpulan yang benar harus didukung data dan tidak melompat terlalu jauh: data tiga bulan tidak membuktikan sesuatu berlaku selamanya. Perhatikan kata semua, sebagian, cenderung, dan meningkat pada stimulus, lalu pilih opsi yang kekuatannya sama dengan data, tidak lebih mutlak.",
    points: [
      "Opsi berkekuatan mutlak (selalu, pasti, tidak pernah) biasanya salah kecuali data menyatakannya.",
      "Kesimpulan induktif yang baik memakai kata cenderung atau pada periode tersebut.",
      "Dua hal yang terjadi bersamaan belum tentu sebab-akibat.",
      "Bandingkan opsi dengan data, bukan dengan pengetahuan umum."
    ],
    traps: [
      "Menggeneralisasi berlebihan dari data yang terbatas.",
      "Memilih opsi yang benar secara umum tetapi tidak disebut dalam stimulus."
    ],
    examples: [
      {
        question: "Data sebuah perpustakaan menunjukkan jumlah peminjam buku naik setiap bulan selama tiga bulan terakhir. Kesimpulan yang paling tepat adalah \u2026",
        options: [
          "Jumlah peminjam pasti terus naik selamanya",
          "Semua warga gemar membaca buku",
          "Jumlah peminjam cenderung meningkat dalam tiga bulan terakhir",
          "Perpustakaan tidak perlu menambah koleksi",
          "Kenaikan disebabkan oleh liburan sekolah"
        ],
        answerIndex: 2,
        explanation: "Data hanya bicara tiga bulan terakhir. Opsi C kekuatannya sama dengan data (cenderung meningkat dalam tiga bulan terakhir). Opsi A dan B terlalu mutlak, D tidak berhubungan, E menambahkan sebab yang tidak ada di data."
      }
    ],
    sync: "Soal kesimpulan dari data pendek muncul di verbal induktif TIU tryout dengan jebakan kata mutlak seperti ini."
  },
  {
    heading: "Analogi kata, sinonim, antonim, dan pengelompokan",
    body: "Kemampuan verbal resmi TIU berfokus pada silogisme, penalaran induktif, dan analitis; analogi kata dan sinonim-antonim adalah latihan verbal pendukung yang sering muncul di bank soal latihan. Untuk analogi, tentukan dulu hubungan pasangan pertama: fungsi (pena untuk menulis), sebab-akibat, bagian-keseluruhan, atau tempat. Baru terapkan hubungan yang sama persis ke pasangan kedua. Untuk sinonim, pilih makna yang paling dekat, bukan yang sekadar berhubungan.",
    points: [
      "Ucapkan hubungannya dalam kalimat: A digunakan untuk B, A adalah bagian dari B, A menyebabkan B.",
      "Sinonim cermat = teliti; antonim hemat = boros.",
      "Pengelompokan kata: cari kategori yang mencakup semua kata kecuali satu.",
      "Waspadai opsi yang hubungannya terbalik arah."
    ],
    traps: [
      "Memilih kata yang berhubungan topiknya tetapi hubungannya berbeda.",
      "Menukar arah hubungan, misalnya alat-fungsi menjadi fungsi-alat."
    ],
    examples: [
      {
        question: "Buku : Membaca = Pena : \u2026",
        options: ["Kertas", "Menulis", "Tinta", "Meja", "Penulis"],
        answerIndex: 1,
        explanation: "Hubungan pasangan pertama: buku adalah benda yang digunakan untuk membaca (alat/sarana dan kegiatan). Pena digunakan untuk menulis. Kertas dan tinta berhubungan dengan pena, tetapi bukan kegiatannya; penulis adalah pelakunya."
      }
    ],
    sync: "Analogi dan sinonim melatih kecepatan verbal TIU di tryout, melengkapi silogisme dan analitis yang resmi di kisi-kisi."
  },
  {
    heading: "Berhitung cepat: persen, pecahan, pangkat, dan estimasi",
    body: "Numerik TIU menilai kecepatan berhitung: pecahan, desimal, persen, pangkat, dan akar. Trik utamanya adalah memecah angka menjadi bagian yang mudah. Persen dipecah menjadi 10% dan 5%; pecahan disederhanakan sebelum dikalikan; perkalian besar didekati dengan estimasi lalu opsi yang jauh dibuang. Sering kali jawaban bisa ditemukan dengan eliminasi tanpa hitungan penuh.",
    points: [
      "15% dari 240 = 10% (24) + 5% (12) = 36.",
      "Sederhanakan pecahan dulu: 18/24 = 3/4 = 0,75 = 75%.",
      "Hafalkan kuadrat 11\u201320 dan akar kuadrat bilangan kuadrat sempurna.",
      "Estimasi: hasil 49 \xD7 51 dekat 50 \xD7 50 = 2.500, buang opsi yang jauh dari itu."
    ],
    traps: [
      "Menghitung persen dari angka yang salah, misalnya diskon dari harga setelah diskon.",
      "Terburu-buru mengalikan angka besar padahal bisa disederhanakan dulu."
    ],
    examples: [
      {
        question: "15% dari 240 adalah \u2026",
        options: ["24", "30", "36", "42", "48"],
        answerIndex: 2,
        explanation: "Pecah persennya: 10% dari 240 = 24, 5% dari 240 = 12. Jumlahkan: 24 + 12 = 36. Cara pecah seperti ini jauh lebih cepat daripada mengalikan 15 \xD7 240 lalu membagi 100."
      }
    ],
    sync: "Berhitung persen dan pecahan adalah fondasi soal numerik TIU tryout, termasuk aritmetika sosial dan perbandingan."
  },
  {
    heading: "Deret lanjutan: selang-seling dan operasi bergantian",
    body: "Bila selisih deret terlihat berantakan, pisahkan suku posisi ganjil dan genap \u2014 sering ada dua pola sederhana yang berjalan bergantian. Pola lain yang sering keluar: operasi bergantian (kali lalu tambah), selisih bertingkat (selisihnya sendiri berpola), dan deret kuadrat/kubik ditambah konstanta. Selalu tulis selisih di bawah deret sebelum menebak.",
    points: [
      "Cek berurutan: selisih, rasio, selisih dari selisih, lalu pisah ganjil-genap.",
      "Deret 3, 10, 6, 20, 12, 30: posisi ganjil 3, 6, 12 (kali 2), posisi genap 10, 20, 30 (tambah 10).",
      "Deret kuadrat: 4, 9, 16, 25, 36 adalah 2\xB2 sampai 6\xB2, berikutnya 49.",
      "Operasi bergantian misalnya \xD72, +3, \xD72, +3 secara berulang."
    ],
    traps: [
      "Memaksakan satu pola selisih pada deret selang-seling.",
      "Berhenti pada pola yang cocok untuk tiga suku pertama tetapi gagal di suku berikutnya."
    ],
    examples: [
      {
        question: "3, 10, 6, 20, 12, 30, \u2026 Bilangan berikutnya adalah \u2026",
        options: ["18", "24", "36", "40", "60"],
        answerIndex: 1,
        explanation: "Pisahkan posisinya. Posisi ganjil: 3, 6, 12 \u2014 tiap suku dikali 2, jadi berikutnya 24. Posisi genap: 10, 20, 30 \u2014 tiap suku ditambah 10. Suku yang ditanyakan berada di posisi ganjil setelah 30, jadi jawabannya 24."
      }
    ],
    sync: "Deret selang-seling adalah pola deret TIU yang paling sering mengecoh di tryout; metode pisah posisi menyelesaikannya dengan cepat."
  },
  {
    heading: "Perbandingan, KPK, dan FPB dalam soal cerita",
    body: "Perbandingan senilai: satu naik, yang lain ikut naik (harga dan jumlah barang). Perbandingan tak senilai: satu naik, yang lain turun (jumlah pekerja dan waktu selesai) \u2014 kuncinya total pekerjaan tetap, jadi kalikan pekerja \xD7 waktu. KPK dipakai untuk kejadian berulang yang bertemu lagi bersamaan; FPB untuk membagi rata sebanyak-banyaknya tanpa sisa.",
    points: [
      "Pekerja bertambah \u2192 waktu berkurang: total pekerjaan = pekerja \xD7 waktu.",
      "Dua lampu berkedip tiap 6 dan 8 menit bertemu lagi tiap KPK(6, 8) = 24 menit.",
      "Membagi 36 permen dan 48 cokelat rata ke paket terbanyak: FPB(36, 48) = 12 paket.",
      "Perbandingan kuantitatif: sederhanakan kedua nilai ke bentuk yang sama sebelum membandingkan."
    ],
    traps: [
      "Memakai perbandingan senilai untuk soal pekerja-waktu yang sebenarnya tak senilai.",
      "Tertukar KPK (bertemu lagi) dengan FPB (membagi rata)."
    ],
    examples: [
      {
        question: "Suatu pekerjaan selesai dalam 12 hari oleh 6 pekerja. Jika dikerjakan 8 pekerja dengan kemampuan sama, pekerjaan selesai dalam \u2026 hari.",
        options: ["8", "9", "10", "14", "16"],
        answerIndex: 1,
        explanation: "Ini perbandingan tak senilai. Total pekerjaan = 6 pekerja \xD7 12 hari = 72 satuan. Dibagi 8 pekerja: 72 \xF7 8 = 9 hari. Pekerja bertambah, waktu berkurang \u2014 bila jawabanmu lebih dari 12, pasti terbalik."
      },
      {
        question: "Lampu A berkedip tiap 6 menit dan lampu B tiap 8 menit. Keduanya berkedip bersama pada awal pengamatan. Keduanya berkedip bersama lagi setelah \u2026 menit.",
        options: ["12", "14", "24", "36", "48"],
        answerIndex: 2,
        explanation: "Kejadian berulang yang bertemu lagi memakai KPK. Kelipatan 6: 6, 12, 18, 24. Kelipatan 8: 8, 16, 24. Yang pertama sama adalah 24 menit."
      }
    ],
    sync: "Pekerja-waktu, KPK, dan FPB adalah soal cerita numerik TIU yang berulang di tryout Paket 1\u20135."
  },
  {
    heading: "Soal cerita: jarak-kecepatan-waktu dan aritmetika sosial",
    body: "Rumus intinya sederhana: jarak = kecepatan \xD7 waktu. Soal berpapasan menjumlahkan kecepatan kedua pihak; soal menyusul memakai selisih kecepatan. Aritmetika sosial menghitung untung, rugi, dan diskon dari harga awal. Diskon bertingkat tidak bisa dijumlahkan langsung: hitung bertahap dari harga setelah diskon pertama.",
    points: [
      "Berpapasan: waktu bertemu = jarak awal \xF7 (kecepatan A + kecepatan B).",
      "Diskon 20% lalu 10% bukan 30%: harga 200.000 \u2192 160.000 \u2192 144.000.",
      "Untung/rugi dihitung dari harga beli, bukan harga jual.",
      "Samakan satuan dulu: km/jam dengan jam, menit diubah ke jam bila perlu."
    ],
    traps: [
      "Menjumlahkan diskon bertingkat menjadi satu persen.",
      "Lupa menyamakan satuan waktu dan kecepatan."
    ],
    examples: [
      {
        question: "Sebuah tas seharga Rp200.000 mendapat diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Harga yang dibayar adalah \u2026",
        options: ["Rp140.000", "Rp144.000", "Rp150.000", "Rp160.000", "Rp180.000"],
        answerIndex: 1,
        explanation: "Hitung bertahap. Diskon pertama 20% dari 200.000 = 40.000, harga menjadi 160.000. Diskon kedua 10% dari 160.000 = 16.000, harga akhir 144.000. Bila diskon dijumlahkan jadi 30%, hasilnya 140.000 \u2014 itu jebakannya."
      }
    ],
    sync: "Diskon bertingkat dan jarak-kecepatan adalah soal cerita TIU tryout yang paling sering menjebak peserta yang menghitung terlalu cepat."
  },
  {
    heading: "Figural dan strategi waktu TIU",
    body: "Figural terdiri dari serial gambar, analogi gambar, dan penalaran matriks 3\xD73. Periksa satu aspek dalam satu waktu: rotasi, jumlah elemen, posisi, lalu arsiran. Pada matriks, baca pola per baris dulu lalu per kolom. Untuk keseluruhan TIU, passing grade 80 setara 16 benar dari 35 soal; target aman latihan 20\u201322 benar. TIU adalah subtes yang paling memakan waktu, jadi aturan melewati soal sulit sangat menentukan.",
    points: [
      "Serial gambar: ikuti satu objek bergerak, abaikan objek lain dulu.",
      "Analogi gambar: temukan aturan gambar 1 ke 2, terapkan persis ke gambar 3.",
      "Matriks 3\xD73: jumlah atau gabungan dua gambar pertama sering menghasilkan gambar ketiga.",
      "Aturan 90 detik: belum ketemu jalannya, tandai dan lanjut; kembali bila waktu tersisa.",
      "Salah dan kosong sama-sama 0: isi tebakan terbaik untuk soal kosong di akhir."
    ],
    traps: [
      "Terpaku pada satu soal hitungan panjang sampai kehabisan waktu untuk soal mudah berikutnya.",
      "Memeriksa semua aspek figural sekaligus sehingga pola sederhana terlewat."
    ],
    examples: [
      {
        question: "Sebuah deret gambar menunjukkan segitiga, persegi, lalu segi lima. Gambar berikutnya dalam pola jumlah sisi adalah \u2026",
        options: ["Segi tiga", "Segi empat", "Segi lima", "Segi enam", "Lingkaran"],
        answerIndex: 3,
        explanation: "Hitung sisinya: segitiga 3 sisi, persegi 4 sisi, segi lima 5 sisi. Jumlah sisi naik satu tiap langkah, jadi berikutnya segi enam (6 sisi). Soal figural sering sesederhana menghitung satu aspek seperti ini."
      }
    ],
    sync: "Tryout TIU berbasis teks melatih verbal dan numeriknya; figural dilatih lewat video figural di halaman ini agar siap menghadapi CAT asli."
  }
];
CPNS_EXTRA_SECTIONS.tkp = [
  {
    heading: "Pelayanan publik mendalam: antrean, berkas, warga marah",
    body: "Pelayanan publik adalah aspek TKP yang paling sering muncul. Pola jawaban berbobot tertinggi selalu menggabungkan tiga hal: empati kepada warga, ketegasan pada prosedur, dan solusi atau alternatif yang sah. Terlalu kaku tanpa empati biasanya hanya berbobot 3\u20134; melanggar prosedur demi kasihan juga tidak pernah berbobot 5. Bantu warga memahami dan melengkapi syaratnya, bukan memotong aturan untuknya.",
    points: [
      "Warga marah: dengarkan, tunjukkan empati, jelaskan prosedur, tawarkan jalan keluar yang sah.",
      "Berkas kurang: bantu cek kelengkapan dan jelaskan yang harus dilengkapi, jangan terima berkas tidak lengkap.",
      "Antrean panjang: beri informasi perkiraan waktu dan pastikan urutan antrean adil.",
      "Prioritaskan bantuan ekstra untuk warga yang kesulitan, tanpa melanggar urutan dan aturan."
    ],
    traps: [
      "Mendahulukan kenalan atau yang memberi imbalan di luar antrean.",
      "Menjawab dengan kaku tanpa empati sampai warga makin emosi.",
      "Menjanjikan hasil yang bukan kewenanganmu."
    ],
    examples: [
      {
        question: "Seorang warga marah karena berkasnya dinyatakan kurang lengkap padahal ia sudah antre lama. Sikap terbaikmu adalah \u2026",
        options: [
          "Meminta warga pulang dan kembali besok tanpa penjelasan",
          "Menerima berkasnya apa adanya agar warga tidak marah",
          "Mendengarkan keluhannya, meminta maaf atas ketidaknyamanan, menunjukkan bagian yang kurang, dan membantu mengecek kelengkapan berkasnya",
          "Menyerahkan warga tersebut kepada rekan lain",
          "Membalas dengan nada tegas agar warga menghormati petugas"
        ],
        answerIndex: 2,
        explanation: "Opsi C menggabungkan empati, penjelasan, dan bantuan nyata tanpa melanggar prosedur \u2014 pola bobot 5. Menerima berkas tidak lengkap melanggar aturan, menyuruh pulang tanpa penjelasan dan menyerahkan ke rekan adalah pasif, membalas nada memperkeruh suasana."
      }
    ],
    sync: "Skenario antrean, berkas, dan keluhan warga adalah soal TKP terbanyak di tryout; pembahasan tryout menunjukkan bobot tiap opsinya."
  },
  {
    heading: "Jejaring kerja mendalam: relasi, ide berbeda, konflik tim",
    body: "Jejaring kerja menilai kemampuan membangun dan merawat hubungan kerja: aktif berkolaborasi, terbuka pada ide rekan dari latar belakang berbeda, dan menyelesaikan konflik dengan komunikasi. Jawaban berbobot 5 bersifat aktif mendekat dan menyelesaikan, bukan menghindar, diam, atau hanya bekerja dengan orang yang sepemikiran.",
    points: [
      "Ide rekan berbeda: dengarkan, nilai isinya, gabungkan yang terbaik untuk tujuan bersama.",
      "Konflik tim: ajak bicara langsung, fokus pada masalah bukan pribadi.",
      "Relasi baru: perkenalkan diri dan bangun komunikasi, jangan menunggu diajak.",
      "Keberhasilan tim dirayakan bersama; kegagalan dievaluasi bersama."
    ],
    traps: [
      "Menghindar dan membiarkan konflik membesar.",
      "Hanya mau bekerja sama dengan rekan yang sepaham.",
      "Menyalahkan rekan di depan atasan untuk menyelamatkan diri."
    ],
    examples: [
      {
        question: "Dalam rapat, rekan dari bidang lain menyampaikan ide yang berbeda dengan rencanamu. Sikap terbaikmu adalah \u2026",
        options: [
          "Mempertahankan rencanamu karena kamu yang paling paham",
          "Diam saja agar rapat cepat selesai",
          "Mendengarkan idenya, menanyakan dasar pertimbangannya, dan mengusulkan menggabungkan kelebihan kedua ide",
          "Meminta atasan langsung memutuskan tanpa diskusi",
          "Mengkritik idenya di depan peserta rapat"
        ],
        answerIndex: 2,
        explanation: "Opsi C terbuka, aktif berdiskusi, dan berorientasi hasil terbaik bersama \u2014 bobot tertinggi. Diam adalah pasif, mempertahankan ego dan mengkritik di depan umum merusak jejaring, menyerahkan ke atasan tanpa usaha diskusi kurang proaktif."
      }
    ],
    sync: "Soal kerja tim dan perbedaan ide muncul berulang di TKP tryout; kuncinya aktif berkomunikasi, bukan menghindar."
  },
  {
    heading: "Sosial budaya mendalam: adat setempat dan adaptasi",
    body: "Sosial budaya menilai kemampuan beradaptasi dan menghormati keberagaman: adat, bahasa, dan kebiasaan masyarakat tempat bertugas. Jawaban terbaik menunjukkan rasa ingin tahu dan penghormatan \u2014 mempelajari kebiasaan setempat, menyesuaikan cara berkomunikasi, dan tidak memaksakan kebiasaan asal. Meremehkan atau menganggap budaya sendiri paling benar adalah bobot terendah.",
    points: [
      "Bertugas di daerah baru: pelajari adat dan bahasa setempat sebisanya.",
      "Perbedaan kebiasaan disikapi dengan menghormati, selama tidak melanggar aturan dan hukum.",
      "Ajak masyarakat setempat berdialog sebelum menjalankan program.",
      "Jaga sikap di acara adat: ikuti tata cara yang berlaku dengan sopan."
    ],
    traps: [
      "Memaksakan kebiasaan daerah asal kepada masyarakat setempat.",
      "Menolak berbaur dan hanya bergaul dengan sesama pendatang.",
      "Mengomentari adat setempat secara merendahkan."
    ],
    examples: [
      {
        question: "Kamu ditugaskan di daerah yang adat dan bahasanya berbeda dari daerah asalmu. Sikap terbaikmu adalah \u2026",
        options: [
          "Tetap memakai kebiasaan daerah asal karena itu yang paling benar",
          "Mempelajari adat dan bahasa setempat, berbaur dengan masyarakat, dan menyesuaikan cara berkomunikasi",
          "Hanya bergaul dengan rekan sesama pendatang",
          "Menghindari kegiatan masyarakat agar tidak salah sikap",
          "Meminta dipindahkan ke daerah asal"
        ],
        answerIndex: 1,
        explanation: "Opsi B menunjukkan adaptasi aktif dan penghormatan pada budaya setempat \u2014 bobot 5. Memaksakan kebiasaan asal dan meremehkan budaya lain berbobot rendah, menghindar dan meminta pindah adalah pasif."
      }
    ],
    sync: "Skenario penugasan di daerah berbeda budaya adalah pola soal sosial budaya TKP di tryout."
  },
  {
    heading: "Teknologi informasi mendalam: sistem baru, data, hoaks",
    body: "Aspek teknologi informasi dan komunikasi menilai kemauan beradaptasi dengan sistem digital dan menjaga keamanan informasi. Jawaban terbaik: mau belajar sistem baru dan membantu rekan yang kesulitan, menjaga kata sandi dan data pribadi/lembaga, serta memeriksa kebenaran informasi sebelum meneruskannya. Menolak teknologi atau menyebar informasi belum terverifikasi berbobot rendah.",
    points: [
      "Sistem digital baru: pelajari, praktikkan, dan bantu rekan yang kesulitan.",
      "Kata sandi dan data tidak dibagikan sembarangan, termasuk kepada rekan yang meminta.",
      "Informasi meragukan: cek sumber resmi sebelum menanggapi atau meneruskan.",
      "Gunakan teknologi untuk mempercepat dan mempermudah pelayanan."
    ],
    traps: [
      "Memberikan kata sandi akun kerja kepada rekan yang mengaku terburu-buru.",
      "Meneruskan pesan berantai tanpa memeriksa kebenarannya.",
      "Menolak memakai sistem baru dan bertahan dengan cara manual."
    ],
    examples: [
      {
        question: "Kantormu menerapkan sistem layanan digital baru dan beberapa rekan kesulitan menggunakannya. Sikap terbaikmu adalah \u2026",
        options: [
          "Menunggu sampai sistemnya diganti lagi",
          "Mempelajari sistem tersebut, menggunakannya, dan membantu rekan yang kesulitan",
          "Tetap memakai cara manual karena lebih terbiasa",
          "Mengeluhkan sistem baru di grup percakapan",
          "Meminta rekan lain mengerjakan bagianmu"
        ],
        answerIndex: 1,
        explanation: "Opsi B proaktif belajar sekaligus membantu rekan \u2014 pola bobot 5 aspek TIK. Menunggu, bertahan manual, mengeluh, dan menyerahkan pekerjaan adalah sikap pasif berbobot rendah."
      }
    ],
    sync: "Soal adaptasi sistem digital dan keamanan data muncul di TKP tryout, sejalan dengan video TKP teknologi informasi di halaman ini."
  },
  {
    heading: "Profesionalisme mendalam: target, kesalahan, disiplin",
    body: "Profesionalisme menilai tanggung jawab, disiplin, dan pengembangan diri. Jawaban berbobot tertinggi mengakui kesalahan dan memperbaikinya, mengevaluasi penyebab kegagalan mencapai target lalu menyusun perbaikan, serta terus belajar meningkatkan kompetensi. Menyalahkan keadaan, orang lain, atau menyembunyikan kesalahan berbobot rendah.",
    points: [
      "Berbuat salah: akui, perbaiki dampaknya, dan cegah terulang.",
      "Target tidak tercapai: evaluasi penyebab dan buat rencana perbaikan yang terukur.",
      "Disiplin waktu dan aturan berlaku juga saat tidak diawasi atasan.",
      "Pengembangan diri: ikuti pelatihan dan pelajari hal baru sesuai tugas."
    ],
    traps: [
      "Menyembunyikan kesalahan agar tidak diketahui atasan.",
      "Menyalahkan rekan atau keadaan atas kegagalan target.",
      "Bekerja hanya saat diawasi."
    ],
    examples: [
      {
        question: "Laporan yang kamu buat ternyata mengandung kesalahan data dan sudah terlanjur dikirim ke atasan. Sikap terbaikmu adalah \u2026",
        options: [
          "Diam saja, berharap atasan tidak menyadarinya",
          "Menyalahkan rekan yang memberi data",
          "Segera melapor kepada atasan, menyampaikan koreksinya, dan memperbaiki laporan tersebut",
          "Mengubah laporan diam-diam tanpa memberi tahu",
          "Menunggu ditegur baru mengaku"
        ],
        answerIndex: 2,
        explanation: "Opsi C bertanggung jawab dan proaktif memperbaiki \u2014 bobot 5 profesionalisme. Diam, menyalahkan, mengubah diam-diam, dan menunggu teguran menunjukkan penghindaran tanggung jawab."
      }
    ],
    sync: "Skenario kesalahan laporan dan kegagalan target adalah soal profesionalisme TKP yang berulang di tryout."
  },
  {
    heading: "Anti radikalisme mendalam: hasutan dan jalur resmi",
    body: "Anti radikalisme menilai sikap menolak paham dan konten yang menghasut kebencian serta kekerasan. Jawaban terbaik bersifat aktif mencegah penyebaran, tetap tenang dan tidak membalas dengan kebencian, mengajak dialog dengan pemahaman kebangsaan, dan memakai jalur resmi bila berlanjut. Diam saja atau sekadar keluar dari grup biasanya berbobot rendah karena tidak menyelesaikan masalah.",
    points: [
      "Konten provokatif di grup kantor: ingatkan dengan sopan, jangan ikut menyebar, laporkan bila berlanjut.",
      "Periksa kebenaran informasi sebelum menanggapi atau meneruskan.",
      "Bedakan kritik yang sah terhadap kebijakan dengan hasutan kebencian terhadap kelompok.",
      "Ajak dialog dan beri pemahaman, bukan memusuhi orangnya."
    ],
    traps: [
      "Ikut menyebarkan konten provokatif karena merasa sependapat.",
      "Membalas ujaran kebencian dengan kebencian.",
      "Diam dan membiarkan hasutan menyebar di lingkungan kerja."
    ],
    examples: [
      {
        question: "Di grup percakapan kantor, seorang rekan berulang kali membagikan konten yang menghasut kebencian terhadap kelompok tertentu. Sikap terbaikmu adalah \u2026",
        options: [
          "Ikut membagikan agar grup ramai",
          "Keluar dari grup tanpa berkata apa-apa",
          "Mengingatkan dengan sopan bahwa konten tersebut menghasut kebencian, tidak ikut menyebarkannya, dan melaporkannya melalui jalur resmi bila berlanjut",
          "Membalas dengan ujaran kebencian terhadap rekan tersebut",
          "Diam saja karena bukan urusanmu"
        ],
        answerIndex: 2,
        explanation: "Opsi C aktif mencegah, tetap sopan, dan memakai jalur resmi \u2014 bobot 5. Keluar grup dan diam bersifat pasif, ikut menyebar dan membalas kebencian adalah yang terburuk."
      }
    ],
    sync: "Skenario grup percakapan dan ujaran kebencian adalah pola soal anti radikalisme TKP di tryout."
  },
  {
    heading: "Integritas di TKP: gratifikasi, pungli, titip absen",
    body: "Situasi integritas sering menyusup ke soal TKP dan TWK: tawaran imbalan untuk memenangkan tender, uang pelicin untuk mempercepat layanan, titip absen, sampai manipulasi data. Jawaban berbobot 5 selalu menolak dan, bila perlu, melaporkan melalui jalur resmi. Menerima dengan alasan jumlahnya kecil atau semua orang melakukannya adalah bobot terendah.",
    points: [
      "Ditawari imbalan terkait jabatan: tolak dan laporkan lewat jalur resmi.",
      "Diminta titip absen: tolak dengan sopan dan jelaskan risikonya.",
      "Data tidak sesuai kenyataan: laporkan apa adanya, jangan dimanipulasi demi terlihat baik.",
      "Kebaikan sesaat yang melanggar aturan tidak pernah berbobot 5."
    ],
    traps: [
      "Menerima imbalan karena jumlahnya kecil atau dianggap tanda terima kasih.",
      "Membantu rekan melanggar aturan atas nama solidaritas.",
      "Diam melihat pungli karena takut bermasalah."
    ],
    examples: [
      {
        question: "Seorang rekan memintamu menitipkan absen karena ia terlambat datang. Sikap terbaikmu adalah \u2026",
        options: [
          "Menitipkan absennya karena sesama rekan harus saling membantu",
          "Menolak dengan sopan dan menyarankannya melapor jujur kepada atasan",
          "Menitipkan absennya asal ia membalas budi nanti",
          "Diam saja dan membiarkan rekan lain yang menitipkan",
          "Melaporkannya dengan menyebarkan ke grup kantor"
        ],
        answerIndex: 1,
        explanation: "Opsi B menolak pelanggaran dengan sopan dan memberi jalan yang benar \u2014 bobot tertinggi. Menitipkan absen adalah manipulasi, diam membiarkan pelanggaran, dan menyebar ke grup mempermalukan tanpa menyelesaikan masalah."
      }
    ],
    sync: "Soal gratifikasi dan titip absen muncul di TKP dan TWK tryout; prinsipnya sama: tolak, jelaskan, jalur resmi."
  },
  {
    heading: "Strategi TKP: membedakan bobot 4 dan 5, target, dan waktu",
    body: "Passing grade TKP 166 dari 45 soal berarti rata-rata bobot di atas 3,7 per soal; target aman latihan 185\u2013200 berarti rata-rata sekitar 4,1\u20134,4. Cara cepat memilih: coret opsi pasif, menghindar, dan menyalahkan orang lain (bobot 1\u20132). Dari sisa opsi, bobot 5 adalah yang paling proaktif menyelesaikan masalah, empatik, mematuhi aturan, dan menjaga hubungan baik sekaligus. Opsi yang baik tetapi hanya sebagian \u2014 misalnya empatik tetapi melanggar prosedur, atau tegas tetapi tanpa empati \u2014 biasanya bobot 3\u20134.",
    points: [
      "Jangan pernah kosong: opsi terburuk bernilai 1, kosong bernilai 0.",
      "Bobot 5 = proaktif + empatik + sesuai aturan + menjaga hubungan baik.",
      "Bobot 4 sering berupa tindakan benar tetapi kurang lengkap, misalnya hanya melapor tanpa membantu menyelesaikan.",
      "Kerjakan TKP dengan ritme cepat dan konsisten; jangan berlama-lama menimbang dua opsi yang mirip.",
      "Latih intuisi bobot dari pembahasan tryout yang menampilkan bobot tiap opsi."
    ],
    traps: [
      "Memilih opsi paling kaku karena terasa paling benar, padahal tanpa empati dan solusi.",
      "Memilih opsi paling baik hati yang ternyata melanggar prosedur.",
      "Mengosongkan soal karena semua opsi terasa kurang ideal."
    ],
    examples: [
      {
        question: "Atasanmu memberi tugas mendadak di luar jam kerja padahal kamu sudah ada janji keluarga. Sikap terbaikmu adalah \u2026",
        options: [
          "Menolak mentah-mentah karena di luar jam kerja",
          "Mengerjakannya sambil mengeluh kepada rekan",
          "Menanyakan urgensi dan tenggatnya, menyampaikan kondisi keluargamu, dan mengusulkan penyelesaian yang tetap memenuhi kebutuhan tugas",
          "Mengabaikan pesan atasan sampai besok",
          "Menyuruh rekan lain mengerjakannya tanpa memberi tahu atasan"
        ],
        answerIndex: 2,
        explanation: "Opsi C berkomunikasi, mencari kejelasan, dan tetap berorientasi menyelesaikan tugas \u2014 pola bobot 5. Menolak mentah-mentah, mengeluh, mengabaikan, dan menyerahkan diam-diam tidak menyelesaikan masalah secara profesional."
      }
    ],
    sync: "Gunakan rincian jawaban tryout untuk memeriksa rata-rata bobot TKP-mu; bila masih di bawah 4, ulangi bagian aspek yang paling banyak kehilangan poin di halaman ini."
  }
];
var STRATEGI_PAGE = {
  id: "strategi-lolos",
  track: "cpns",
  title: "Strategi Lolos CPNS",
  subtitle: "CPNS \xB7 SKD",
  info: [
    { label: "SKD resmi", value: "110 soal \xB7 100 menit" },
    { label: "Nilai maksimal", value: "550" },
    { label: "Passing grade", value: "TWK 65 \xB7 TIU 80 \xB7 TKP 166" },
    { label: "Dasar kisi-kisi", value: "KepmenPANRB No. 674/2026" }
  ],
  intro: "Halaman ini merangkum cara membaca passing grade SKD, menentukan target skor yang aman untuk latihan, mengatur 100 menit ujian, dan menyusun rencana belajar 30 hari dengan materi dan tryout di Tryout Lulus. Strategi yang tepat meningkatkan peluang lolosmu, tetapi tidak ada yang bisa menjamin kelulusan \u2014 yang menentukan tetap persiapanmu dan persaingan pada formasi yang kamu pilih.",
  tips: [
    "Kejar target aman latihan, bukan sekadar passing grade: TWK 85\u201390, TIU 100\u2013110, TKP 185\u2013200.",
    "TKP adalah subtes terbesar dan passing grade-nya tertinggi secara persentase \u2014 jangan pernah mengabaikannya.",
    "Latihan selalu dengan timer dan selalu baca rincian jawaban setelah tryout selesai.",
    "Pendaftaran dan seleksi CPNS gratis melalui portal resmi SSCASN; waspadai calo dan janji kelulusan."
  ],
  topics: [
    "Peta SKD: 110 soal, 100 menit, nilai maksimal 550",
    "Passing grade TWK 65, TIU 80, TKP 166",
    "Target skor aman latihan tiap subtes",
    "Subtes paling menentukan: TKP",
    "Manajemen waktu 100 menit",
    "Aturan melewati soal sulit dan mengisi tebakan",
    "Rencana belajar 30 hari",
    "Siklus belajar: materi, tryout, rincian jawaban, ulangi",
    "Jebakan umum dan kesalahan fatal peserta",
    "Cek jadwal dan pengumuman resmi di SSCASN/BKN"
  ],
  videos: [],
  links: [
    { label: "Portal pendaftaran CPNS \u2014 SSCASN BKN", url: "https://sscasn.bkn.go.id/" },
    { label: "Badan Kepegawaian Negara (BKN)", url: "https://bkn.go.id/" },
    {
      label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
      url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp"
    }
  ],
  syncNote: "Strategi ini dipakai bersama Tryout CPNS Gratis dan Paket 1\u20135 (110 soal, 100 menit per paket): kerjakan tryout dengan timer, bandingkan skor per subtes dengan target aman di halaman ini, lalu pelajari materi subtes yang masih di bawah target.",
  sections: [
    {
      heading: "Peta SKD dan passing grade yang harus dilewati",
      body: "SKD CPNS terdiri dari 110 soal dalam 100 menit dengan nilai maksimal 550, sesuai KepmenPANRB No. 674 Tahun 2026. TWK 30 soal (maksimal 150, passing grade 65), TIU 35 soal (maksimal 175, passing grade 80), dan TKP 45 soal (maksimal 225, passing grade 166). Ketiga passing grade harus dilewati; skor total tinggi tidak menolong bila satu subtes berada di bawah passing grade-nya. Untuk formasi kebutuhan khusus berlaku ketentuan tersendiri, misalnya cum laude/diaspora total minimal 311 dengan TIU minimal 85, serta disabilitas/Papua total minimal 286 dengan TIU minimal 60.",
      points: [
        "TWK: passing grade 65 setara 13 jawaban benar dari 30 soal.",
        "TIU: passing grade 80 setara 16 jawaban benar dari 35 soal.",
        "TKP: passing grade 166 berarti rata-rata bobot di atas 3,7 dari 45 soal.",
        "Total nilai maksimal SKD 550 = TWK 150 + TIU 175 + TKP 225.",
        "Rata-rata waktu hanya sekitar 54 detik per soal, jadi kecepatan sama pentingnya dengan ketepatan."
      ],
      traps: [
        "Hanya mengejar skor total dan mengabaikan satu subtes yang di bawah passing grade.",
        "Menganggap passing grade sebagai target akhir, padahal itu batas minimum."
      ],
      examples: [
        {
          question: "Seorang peserta menjawab benar 12 soal TWK. Skor TWK-nya dan statusnya terhadap passing grade adalah \u2026",
          options: [
            "60, sudah melewati passing grade 65",
            "60, belum melewati passing grade 65",
            "65, tepat di passing grade",
            "70, sudah melewati passing grade 65",
            "12, belum melewati passing grade 65"
          ],
          answerIndex: 1,
          explanation: "Tiap jawaban benar TWK bernilai 5, jadi 12 \xD7 5 = 60. Passing grade TWK adalah 65, sehingga peserta ini belum melewatinya dan butuh minimal 13 jawaban benar."
        }
      ],
      sync: "Halaman hasil tryout menampilkan skor per subtes beserta indikator passing grade-nya; bandingkan selalu dengan angka di bagian ini."
    },
    {
      heading: "Subtes paling menentukan: TKP, tanpa mengabaikan TWK dan TIU",
      body: "TKP adalah subtes paling menentukan karena dua alasan: nilai maksimalnya terbesar (225 dari 550) dan passing grade-nya tertinggi secara persentase (166 dari 225, sekitar 74%, dibandingkan TWK 65 dari 150 dan TIU 80 dari 175 yang masing-masing di bawah 50%). Artinya, peserta yang mengabaikan TKP hampir pasti gagal di gerbang pertama. Meski begitu, TWK dan TIU tetap gerbang yang harus dilewati, dan skor total tetap penting untuk bersaing dengan peserta lain pada formasi yang sama.",
      points: [
        "TKP menyumbang 225 dari 550 nilai maksimal SKD.",
        "Rata-rata bobot TKP harus di atas 3,7; jawaban asal pilih biasanya tidak cukup.",
        "TWK paling cepat naik lewat hafalan pasal kunci dan latihan soal situasi.",
        "TIU paling memakan waktu; latih kecepatan deret, berhitung, dan aturan melewati soal sulit."
      ],
      traps: [
        "Menganggap TKP mudah karena tidak ada jawaban salah, lalu tidak pernah melatihnya.",
        "Menghabiskan seluruh waktu belajar untuk TIU dan membiarkan TKP di bawah passing grade."
      ],
      examples: [
        {
          question: "Dari 45 soal TKP, seorang peserta memperoleh bobot 4 pada 20 soal pertama. Agar mencapai passing grade 166, rata-rata bobot minimum yang dibutuhkan pada 25 soal sisanya adalah sekitar \u2026",
          options: ["2,4", "3,0", "3,4", "4,0", "4,4"],
          answerIndex: 2,
          explanation: "20 soal berbobot 4 menghasilkan 80 poin. Kekurangan menuju 166 adalah 86 poin dari 25 soal, jadi rata-ratanya 86 \xF7 25 = 3,44 atau sekitar 3,4. Ini menunjukkan konsistensi bobot 4 sangat membantu, dan bobot 1\u20132 harus dihindari."
        }
      ],
      sync: "Di rincian jawaban tryout, periksa bobot TKP yang kamu peroleh per soal; hitung rata-ratanya untuk tahu jarakmu ke passing grade."
    },
    {
      heading: "Target skor aman untuk latihan",
      body: "Passing grade adalah batas minimum, bukan target latihan. Soal asli bisa terasa lebih sulit dan kondisi ujian bisa berbeda, jadi bidik skor latihan yang memberi cadangan. Rekomendasi target aman di Tryout Lulus: TWK 85\u201390 (17\u201318 benar), TIU 100\u2013110 (20\u201322 benar), dan TKP 185\u2013200 (rata-rata bobot sekitar 4,1\u20134,4). Bila tryout lengkapmu konsisten berada di kisaran itu, peluangmu melewati passing grade jauh lebih besar \u2014 tetap bukan jaminan, karena hasil akhir juga bergantung pada persaingan formasi.",
      points: [
        "TWK target aman 85\u201390, cadangan 20\u201325 poin di atas passing grade 65.",
        "TIU target aman 100\u2013110, cadangan 20\u201330 poin di atas passing grade 80.",
        "TKP target aman 185\u2013200, cadangan 19\u201334 poin di atas passing grade 166.",
        "Nilai konsistensi dari beberapa tryout, bukan satu hasil terbaik saja."
      ],
      traps: [
        "Berpuas diri setelah sekali melewati passing grade di tryout gratis yang soalnya lebih sedikit.",
        "Membandingkan skor antar paket tanpa melihat skor per subtesnya."
      ],
      examples: [],
      sync: "Paket Tryout CPNS 1\u20135 masing-masing 110 soal format SKD; gunakan kelimanya untuk mengukur konsistensi target aman ini."
    },
    {
      heading: "Manajemen waktu 100 menit",
      body: "Seratus menit untuk 110 soal berarti kamu harus punya alokasi dan berani melewati soal sulit. Alokasi latihan yang disarankan: TWK sekitar 25 menit, TIU sekitar 40 menit, TKP sekitar 30 menit, dan sisa sekitar 5 menit untuk memeriksa soal kosong. TIU diberi porsi terbesar karena ada hitungan; TKP dikerjakan dengan ritme cepat dan konsisten. Bila satu soal belum ketemu jalannya setelah sekitar 90 detik, tandai, lanjut, dan kembali bila waktu tersisa.",
      points: [
        "Alokasi latihan: TWK \xB125 menit, TIU \xB140 menit, TKP \xB130 menit, cadangan \xB15 menit.",
        "Kerjakan soal yang kamu kuasai lebih dulu di tiap subtes.",
        "TWK dan TIU: salah dan kosong sama-sama 0, jadi isi tebakan terbaik untuk soal kosong di akhir.",
        "TKP: jangan pernah kosong, opsi terburuk pun bernilai 1.",
        "Latihan tryout selalu memakai timer agar ritme ini terbentuk sebelum ujian asli."
      ],
      traps: [
        "Terpaku pada satu soal TIU panjang sampai mengorbankan banyak soal mudah.",
        "Menyisakan soal kosong padahal tebakan tidak mengurangi skor TWK/TIU.",
        "Menghabiskan waktu di TKP menimbang dua opsi yang mirip."
      ],
      examples: [],
      sync: "Timer tryout Paket 1\u20135 berjalan 100 menit seperti SKD asli; catat subtes mana yang paling sering kehabisan waktu."
    },
    {
      heading: "Rencana belajar 30 hari",
      body: "Rencana ini membagi 30 hari menjadi empat fase. Hari 1\u20132: kerjakan tryout gratis sebagai diagnostik, catat subtes terlemah, lalu baca halaman Strategi ini dan materi subtes tersebut. Hari 3\u201310: perdalam TWK dan TKP bergantian (pasal kunci, pengamalan sila, enam aspek TKP) sambil menjawab contoh soal di tiap bagian materi. Hari 11\u201320: fokus TIU (deret, berhitung cepat, perbandingan, verbal) dan satu tryout lengkap di tengah fase. Hari 21\u201328: tryout lengkap Paket 1\u20135 bergantian dengan membaca rincian jawaban dan mengulang materi dari soal yang salah. Hari 29\u201330: satu tryout terakhir dengan timer penuh, ulasan ringan pasal kunci dan jebakan TKP, lalu istirahat cukup.",
      points: [
        "Hari 1\u20132: diagnostik tryout gratis dan tentukan subtes terlemah.",
        "Hari 3\u201310: TWK + TKP, contoh soal tiap bagian materi, checklist topik.",
        "Hari 11\u201320: TIU intensif plus satu tryout lengkap sebagai pengukur.",
        "Hari 21\u201328: tryout lengkap bergantian dengan membaca rincian jawaban per soal.",
        "Hari 29\u201330: simulasi terakhir, ulasan ringan, tidur cukup sebelum ujian.",
        "Sesuaikan porsi hari dengan subtes terlemahmu; rencana ini kerangka, bukan aturan kaku."
      ],
      traps: [
        "Belajar materi terus tanpa pernah tryout dengan timer.",
        "Tryout terus tanpa membaca pembahasan, sehingga kesalahan yang sama berulang.",
        "Begadang semalam sebelum ujian sampai konsentrasi turun."
      ],
      examples: [],
      sync: "Checklist topik di halaman TWK, TIU, dan TKP membantumu menandai materi yang sudah selesai selama rencana 30 hari ini."
    },
    {
      heading: "Siklus belajar yang membuat skor naik",
      body: "Skor naik dari siklus yang berulang, bukan dari sekali baca materi. Siklusnya: pelajari satu bagian materi, jawab contoh soalnya sebelum melihat pembahasan, kerjakan tryout dengan timer, baca rincian jawaban per soal (jawabanmu, kunci jawaban, dan pembahasannya), catat pola kesalahanmu, lalu ulangi materi bagian itu. Unduh PDF hasil tryout sebagai bahan belajar di rumah dan tandai soal yang masih salah untuk diulang beberapa hari kemudian.",
      points: [
        "Contoh soal di materi: jawab dulu, baru buka pembahasannya.",
        "Rincian jawaban: periksa soal salah dan kosong lebih dulu, lalu soal benar yang masih ragu.",
        "Catat pola kesalahan: pasal yang tertukar, deret selang-seling, opsi TKP berbobot rendah, dan sebagainya.",
        "Ulangi soal yang salah setelah beberapa hari, bukan langsung menghafal jawabannya."
      ],
      traps: [
        "Membaca pembahasan tanpa mencoba menjawab lebih dulu.",
        "Hanya melihat skor total tanpa membuka rincian jawaban per soal."
      ],
      examples: [],
      sync: "Tombol materi terkait pada rincian jawaban tryout membawamu langsung ke halaman Belajar subtes soal tersebut."
    },
    {
      heading: "Jebakan umum, kesalahan fatal, dan info resmi",
      body: "Kesalahan yang paling sering menggagalkan peserta sebenarnya bisa dihindari: hanya menghafal tanpa latihan soal situasi, mengabaikan TKP, terpaku pada soal TIU sulit, menyisakan soal kosong, dan belajar tanpa timer. Di luar ujian, pendaftaran CPNS dilakukan gratis melalui portal resmi SSCASN dan jadwal seleksi diumumkan BKN \u2014 sesuai jadwal BKN, SKD CAT dilaksanakan 2\u201321 Februari 2027. Waspadai calo dan pihak yang menjanjikan kelulusan dengan imbalan; tidak ada jalur resmi seperti itu.",
      points: [
        "Cek pengumuman dan jadwal hanya di SSCASN dan situs BKN.",
        "Pendaftaran CPNS gratis; janji kelulusan berbayar adalah penipuan.",
        "Siapkan diri jauh sebelum jadwal SKD, jangan menunggu pengumuman hasil administrasi.",
        "Strategi dan latihan meningkatkan peluang lolos, tetapi tidak ada jaminan kelulusan dari pihak mana pun."
      ],
      traps: [
        "Percaya bocoran soal atau janji lulus dari calo.",
        "Mengikuti jadwal dari media sosial tanpa memeriksa situs resmi.",
        "Menunda belajar sampai jadwal ujian dekat."
      ],
      examples: [],
      sync: "Menu Formasi di Tryout Lulus merangkum formasi dan jadwal CPNS 2026 dengan tautan resminya; selalu verifikasi ulang di SSCASN/BKN."
    }
  ]
};

// src/belajar.ts
var BELAJAR_AI_VIDEOS = {
  tiu: {
    sectionTitle: "Video Pembelajaran AI",
    title: "TIU \u2014 Deret Angka",
    description: "Video pembelajaran AI Tryout Lulus: tutor menjelaskan cara membaca pola deret angka dengan gaya cerita santai. Putar Klip 1\u20136 berurutan (total \xB11 menit).",
    clips: [1, 2, 3, 4, 5, 6].map((n) => ({
      key: `tiu-deret-angka-klip-${n}`,
      label: `Klip ${n}`
    }))
  },
  twk: {
    sectionTitle: "Video Pembelajaran AI",
    title: "TWK \u2014 Pancasila & UUD 1945",
    description: "Video pembelajaran AI Tryout Lulus: tutor menjelaskan Pancasila dan UUD 1945 dengan gaya cerita santai. Putar Klip 1\u20136 berurutan (total \xB11 menit).",
    clips: [1, 2, 3, 4, 5, 6].map((n) => ({
      key: `twk-pancasila-klip-${n}`,
      label: `Klip ${n}`
    }))
  },
  tkp: {
    sectionTitle: "Video Animasi",
    title: "TKP \u2014 Animasi Tes Karakteristik Pribadi",
    description: "Video animasi Tryout Lulus: Klip 1 pengantar TKP 45 soal dan passing grade 166, Klip 2 pelayanan publik, Klip 3 integritas & profesionalisme, Klip 4 kerja sama & komunikasi, Klip 5 tips memilih jawaban berbobot tertinggi (nilai 1\u20135), Klip 6 penutup. Putar Klip 1\u20136 berurutan.",
    clips: [1, 2, 3, 4, 5, 6].map((n) => ({
      key: `tkp-animasi-klip-${n}`,
      label: `Klip ${n}`
    }))
  }
};
var BELAJAR_PAGES = [
  {
    id: "twk",
    track: "cpns",
    title: "TWK \u2014 Tes Wawasan Kebangsaan",
    subtitle: "CPNS \xB7 SKD",
    info: [
      { label: "Jumlah soal (SKD resmi)", value: "30 soal" },
      { label: "Nilai maksimal", value: "150" },
      { label: "Passing grade", value: "65" },
      { label: "Penskoran", value: "Benar 5 \xB7 salah/kosong 0" }
    ],
    intro: "TWK mengukur penguasaan wawasan kebangsaan dalam lima komponen: Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika), dan Bahasa Indonesia. Soal modern TWK banyak berbentuk penalaran situasi, bukan sekadar hafalan pasal \u2014 jadi pahami nilai di balik tiap sila dan pasal kunci, lalu latih menerapkannya pada kasus.",
    tips: [
      "Hafalkan pasal-pasal kunci UUD 1945: 1, 25A, 26, 27, 28A\u201328J, 30, 31, 33, 34, 37.",
      "Untuk soal situasi, pilih jawaban yang paling mengutamakan kepentingan bangsa dan persatuan.",
      "Waspadai opsi yang benar secara fakta tetapi tidak menjawab inti pertanyaan."
    ],
    topics: [
      "Nasionalisme: cinta tanah air & identitas nasional",
      "Integritas: kejujuran & konsistensi moral",
      "Bela Negara: nilai dasar & kerelaan berkorban",
      "Pancasila: 5 sila, butir-butir, sejarah 1 Juni 1945",
      "Piagam Jakarta 22 Juni 1945",
      "UUD NRI 1945: Pembukaan 4 alinea & pasal-pasal kunci",
      "4 kali amandemen UUD 1945 (1999\u20132002)",
      "NKRI: negara kesatuan & kepulauan, Deklarasi Djuanda",
      "Wawasan Nusantara",
      "Bhinneka Tunggal Ika & Kakawin Sutasoma",
      "Bahasa Indonesia sebagai bahasa nasional & negara",
      "Sejarah: Sumpah Pemuda, BPUPKI/PPKI, Proklamasi"
    ],
    videos: [
      {
        title: "RUMUS RAHASIA SOAL TWK CPNS DAN KEDINASAN 2025",
        channel: "Privat Al-Faiz",
        url: "https://www.youtube.com/watch?v=Xiy3josa3OY",
        embedId: "Xiy3josa3OY",
        topic: "Trik & penalaran TWK: Pancasila, UUD 1945, kata kunci soal"
      },
      {
        title: "Latihan Soal SKD CPNS Paket 12: TWK TIU TKP untuk CASN dan Kedinasan",
        channel: "NAMSA Class",
        url: "https://www.youtube.com/watch?v=EIR4VnrCcwY",
        embedId: "EIR4VnrCcwY",
        topic: "Bagian TWK: peraturan perundang-undangan, Bhinneka Tunggal Ika, wilayah laut Indonesia",
        note: "Narasi memakai suara AI; soal disusun orisinal, bukan soal resmi."
      },
      {
        title: "TRYOUT FULL 110 SOAL SKD CPNS 2026/2027 SEKALI DUDUK | 100 MENIT + PEMBAHASAN",
        channel: "SiapSKD",
        url: "https://www.youtube.com/watch?v=9_9DR7nUu5I",
        embedId: "9_9DR7nUu5I",
        topic: "Tryout penuh 110 soal sesuai kisi-kisi KepmenPANRB 674/2026; TWK soal 1\u201330 + pembahasan",
        note: "Narasi memakai text-to-speech (AI)."
      }
    ],
    links: [
      {
        label: "Latihan soal TWK gratis: Pancasila, UUD 1945, NKRI + pembahasan (belajarcpns.id)",
        url: "https://belajarcpns.id/berita/latihan-soal-twk-cpns-pancasila-uud-1945-dan-nkri-pembahasan"
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
        url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp"
      }
    ]
  },
  {
    id: "tiu",
    track: "cpns",
    title: "TIU \u2014 Tes Intelegensia Umum",
    subtitle: "CPNS \xB7 SKD",
    info: [
      { label: "Jumlah soal (SKD resmi)", value: "35 soal" },
      { label: "Nilai maksimal", value: "175" },
      { label: "Passing grade", value: "80" },
      { label: "Penskoran", value: "Benar 5 \xB7 salah/kosong 0" }
    ],
    intro: "TIU terdiri dari kemampuan verbal (silogisme, penalaran induktif, analitis), numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), dan figural (serial gambar, analogi gambar, matriks 3\xD73). Kunci TIU adalah kecepatan: kenali pola deret dan trik hitung cepat, dan jangan terpaku terlalu lama pada satu soal.",
    tips: [
      "Deret angka: cek selisih, rasio, lalu pola selang-seling (ganjil/genap dipisah).",
      "Silogisme: gambar diagram himpunan bila ragu; kesimpulan harus pasti, bukan mungkin.",
      "Soal cerita: tulis yang diketahui dan ditanya, sederhanakan angka sebelum menghitung.",
      "Figural: perhatikan rotasi, jumlah elemen, dan posisi secara bergantian."
    ],
    topics: [
      "Verbal: silogisme & kesimpulan logis",
      "Verbal: penalaran induktif & analitis",
      "Verbal: analogi kata, sinonim, antonim",
      "Numerik: pecahan, desimal, persen, pangkat, akar",
      "Numerik: deret angka (selisih, rasio, selang-seling)",
      "Numerik: perbandingan kuantitatif & perbandingan senilai/tak senilai",
      "Numerik: soal cerita jarak\u2013kecepatan\u2013waktu",
      "Numerik: KPK, FPB, aritmetika sosial (untung, diskon)",
      "Figural: serial/deret gambar",
      "Figural: analogi gambar",
      "Figural: penalaran matriks 3\xD73 (9 kotak)"
    ],
    videos: [
      {
        title: "PREDIKSI SOAL TIU CPNS 2026 \u2014 Trik Cepat Pola Bilangan Kurang dari 1 Menit!",
        channel: "ALMAHYA Academy",
        url: "https://www.youtube.com/watch?v=hddo8eZmD_8",
        embedId: "hddo8eZmD_8",
        topic: "Numerik: trik cepat pola bilangan dalam tabel"
      },
      {
        title: "SOAL TIU CPNS 2027 FIGURAL",
        channel: "Privat Al Faiz",
        url: "https://www.youtube.com/watch?v=md8ZxCujBFk",
        embedId: "md8ZxCujBFk",
        topic: "Figural: analogi gambar, serial gambar, ketidaksamaan gambar, matriks 9 kotak"
      },
      {
        title: "Soal TIU CPNS 2026/2027 #Shorts Deret Angka Selang-Seling + Pembahasan & Trik Cepat SKD",
        channel: "SiapSKD",
        url: "https://www.youtube.com/shorts/k3Y_J1vvWLY",
        embedId: "k3Y_J1vvWLY",
        topic: "Numerik: deret angka selang-seling (suku ganjil +5, genap \u221211)"
      }
    ],
    links: [
      {
        label: "Contoh soal TIU + pembahasan: verbal, numerik, figural (bedahskd.id)",
        url: "https://bedahskd.id/contoh-soal-tiu"
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 & passing grade (bewara.co.id)",
        url: "https://bewara.co.id/kisi-kisi-skd-cpns-2026-cek-materi-twk-tiu-tkp-dan-passing-grade-nya"
      }
    ]
  },
  {
    id: "tkp",
    track: "cpns",
    title: "TKP \u2014 Tes Karakteristik Pribadi",
    subtitle: "CPNS \xB7 SKD",
    info: [
      { label: "Jumlah soal (SKD resmi)", value: "45 soal" },
      { label: "Nilai maksimal", value: "225" },
      { label: "Passing grade", value: "166" },
      { label: "Penskoran", value: "Tiap opsi berbobot 1\u20135, kosong 0" }
    ],
    intro: "TKP menilai karakter dalam enam aspek resmi: pelayanan publik, jejaring kerja, sosial budaya, teknologi informasi dan komunikasi, profesionalisme, dan anti radikalisme. Tidak ada jawaban salah mutlak \u2014 tiap opsi berbobot 1 sampai 5. Jawaban berbobot tertinggi hampir selalu yang paling proaktif, empatik, tetap mematuhi aturan, dan berorientasi solusi.",
    tips: [
      "Jangan pernah kosongkan TKP: opsi terburuk pun bernilai 1, kosong bernilai 0.",
      "Hindari opsi pasif (diam, menunggu, membiarkan) dan opsi melanggar aturan demi kebaikan sesaat.",
      "Pilih tindakan yang menyelesaikan masalah sekaligus menjaga hubungan baik dengan semua pihak.",
      "Target aman: rata-rata bobot di atas 3,7 per soal untuk melewati passing grade 166."
    ],
    topics: [
      "Pelayanan publik: empati, antrean, keluhan warga",
      "Jejaring kerja: kolaborasi & komunikasi tim",
      "Sosial budaya: toleransi & adaptasi budaya setempat",
      "Teknologi informasi & komunikasi: adaptasi digital, keamanan data",
      "Profesionalisme: tanggung jawab, disiplin, pengembangan diri",
      "Anti radikalisme: menolak hasutan & ujaran kebencian",
      "Integritas dalam situasi: gratifikasi, titip absen, pungli"
    ],
    videos: [
      {
        title: "Prediksi Soal TKP CPNS Bagi PPPK Penuh Waktu Berdasarkan Kisi Kisi Terbaru Part 3",
        channel: "Bimbel Ladida",
        url: "https://www.youtube.com/watch?v=tjo8iT1zOYI",
        embedId: "tjo8iT1zOYI",
        topic: "TKP umum berdasarkan kisi-kisi terbaru + trik cepat"
      },
      {
        title: "EPS 15: Cara Jawab TKP Pelayanan Publik 2026",
        channel: "AFH Privat",
        url: "https://www.youtube.com/watch?v=V5y0xuXshjQ",
        embedId: "V5y0xuXshjQ",
        topic: "TKP pelayanan publik: empati + ketegasan prosedur, jebakan jawaban terlalu kaku vs melanggar aturan"
      },
      {
        title: "Latihan Soal SKD CPNS Paket 12: TWK TIU TKP untuk CASN dan Kedinasan",
        channel: "NAMSA Class",
        url: "https://www.youtube.com/watch?v=EIR4VnrCcwY",
        embedId: "EIR4VnrCcwY",
        topic: "Bagian TKP: teknologi informasi & komunikasi, profesionalisme",
        note: "Narasi memakai suara AI; soal disusun orisinal, bukan soal resmi."
      }
    ],
    links: [
      {
        label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
        url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp"
      }
    ]
  },
  {
    id: "pu",
    track: "snbt",
    title: "Penalaran Umum (PU)",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "30 soal" },
      { label: "Waktu", value: "30 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" }
    ],
    intro: "Penalaran Umum menguji penalaran induktif (kesesuaian pernyataan, sebab-akibat), deduktif (simpulan logis, penalaran analitik), dan kuantitatif (kuantitas, hubungan matematika sederhana, aritmatika dasar). Dengan rata-rata 1 menit per soal, biasakan membaca pertanyaan dulu, lalu mencari informasi yang relevan pada stimulus.",
    tips: [
      "Simpulan logis harus pasti benar berdasarkan stimulus, bukan pengetahuan umum.",
      "Untuk soal kuantitas, sederhanakan kedua nilai sebelum membandingkan.",
      "Tandai soal hitungan panjang dan kerjakan soal cepat lebih dulu."
    ],
    topics: [
      "Induktif: kesesuaian pernyataan dengan stimulus",
      "Induktif: hubungan sebab-akibat",
      "Deduktif: simpulan logis (silogisme)",
      "Deduktif: penalaran analitik (urutan, posisi, jadwal)",
      "Kuantitatif: perbandingan kuantitas",
      "Kuantitatif: hubungan matematika sederhana",
      "Kuantitatif: aritmatika dasar & pola bilangan"
    ],
    videos: [
      {
        title: "SOAL UTBK 2025 PENALARAN UMUM KUANTITATIF",
        channel: "Privat Al Faiz",
        url: "https://youtu.be/PQM3CBf4U4c",
        embedId: "PQM3CBf4U4c",
        topic: "Penalaran umum kuantitatif"
      },
      {
        title: "Pembahasan soal simulasi resmi SNPMB 2024 (Penalaran Umum)",
        channel: "Channel belum terkonfirmasi",
        url: "https://www.youtube.com/watch?v=-IueGNTeNig",
        embedId: "-IueGNTeNig",
        topic: "Pembahasan contoh soal simulasi resmi SNPMB 2024"
      },
      {
        title: "Penalaran Umum (Bocoran Contoh Soal UTBK 2023)",
        channel: "Diduga Bimbel BIC (belum terkonfirmasi)",
        url: "https://www.youtube.com/watch?v=Vj9de53dt94",
        embedId: "Vj9de53dt94",
        topic: "Contoh soal UTBK 2023 \u2014 kisi-kisi masih relevan untuk 2026",
        note: "Video tahun 2023; kisi-kisi PU tidak berubah."
      }
    ],
    links: [
      {
        label: "Materi Penalaran Umum UTBK gratis (Zenius)",
        url: "https://www.zenius.net/blog/utbk-tps-penalaran-umum"
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      }
    ]
  },
  {
    id: "pk",
    track: "snbt",
    title: "Pengetahuan Kuantitatif (PK)",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "20 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" }
    ],
    intro: "Pengetahuan Kuantitatif mencakup bilangan, aljabar dan fungsi, geometri, serta statistika dan peluang. Di Tryout Lulus, PK digabung dengan Penalaran Matematika dalam kelompok Kuantitatif. Kuasai operasi aljabar dasar dan sifat fungsi \u2014 keduanya paling sering menjadi fondasi soal-soal berikutnya.",
    tips: [
      "Fungsi komposisi & invers: kerjakan dari fungsi terdalam, perhatikan domain.",
      "Pertidaksamaan: gambar garis bilangan untuk menghindari salah tanda.",
      "Kecukupan data: nilai tiap pernyataan sendiri-sendiri sebelum menggabungkan."
    ],
    topics: [
      "Bilangan: operasi, sifat, dan representasi",
      "Aljabar: bentuk aljabar & persamaan",
      "Fungsi: komposisi & invers",
      "Geometri: bangun datar, kesebangunan, garis & sudut",
      "Statistika: mean, median, modus, jangkauan",
      "Peluang & aturan pencacahan",
      "Kecukupan data (data sufficiency)"
    ],
    videos: [
      {
        title: "Jika f(x) = x + 2, dan g(x) = x/(x+5), nilai g^-1(f(4)) = ...",
        channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
        url: "https://www.youtube.com/watch?v=fJ-lm5ZgTtM",
        embedId: "fJ-lm5ZgTtM",
        topic: "Fungsi invers & komposisi, fungsi rasional (soal asli UTBK SNBT, Prosus INTEN)"
      },
      {
        title: "Daerah S dari bidang kartesius adalah himpunan semua solusi dari sistem pertidaksamaan linier...",
        channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
        url: "https://www.youtube.com/watch?v=qQgvAUImCZg",
        embedId: "qQgvAUImCZg",
        topic: "Sistem pertidaksamaan linier dua variabel, daerah penyelesaian, kuadran"
      },
      {
        title: "SOAL UTBK 2025 PENGETAHUAN KUANTITATIF OPERASI KHUSUS",
        channel: "Privat Al Faiz",
        url: "https://youtu.be/o6aRDtxJiZU",
        embedId: "o6aRDtxJiZU",
        topic: "Operasi khusus (operasi yang didefinisikan dalam soal)"
      }
    ],
    links: [
      {
        label: "Simulasi UTBK-SNBT 2026 gratis, 160 soal 195 menit (Defantri)",
        url: "https://www.defantri.com/p/simulasi-utbk-snbt-160-soal.html"
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      }
    ]
  },
  {
    id: "lit-bi",
    track: "snbt",
    title: "Literasi Bahasa Indonesia",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "30 soal" },
      { label: "Waktu", value: "45 menit" },
      { label: "Kelompok", value: "Tes Literasi" }
    ],
    intro: "Literasi Bahasa Indonesia menguji kemampuan memahami, menyimpulkan, dan menilai teks: teks personal inspiratif, eksplanatif saintek dan sosial-humaniora, ulasan, dan argumentatif. Kuncinya adalah membedakan fakta, opini, dan inferensi, serta menemukan gagasan utama tiap paragraf dengan cepat.",
    tips: [
      "Baca pertanyaan dulu, lalu pindai teks mencari kata kunci yang sama.",
      "Inferensi yang benar harus didukung teks, bukan sekadar masuk akal.",
      "Untuk makna kata, uji tiap opsi dengan menggantinya ke dalam kalimat."
    ],
    topics: [
      "Menentukan inti bacaan & gagasan utama",
      "Menyimpulkan isi bacaan",
      "Makna kontekstual kata",
      "Tema & nilai dalam teks sastra",
      "Unsur eksplanatif teks saintek & sosial-humaniora",
      "Proses & sebab-akibat dalam bacaan eksplanatif",
      "Kelengkapan & keakuratan paparan teks ulasan",
      "Gagasan pendirian relevan/tidak relevan (argumentatif)",
      "Fakta/data & simpulan pendukung gagasan",
      "Inferensi meyakinkan dalam bacaan argumentatif"
    ],
    videos: [
      {
        title: "DISCUSSION OF UTBK QUESTIONS - INDONESIAN LANGUAGE LITERACY - UTBK 2023",
        channel: "Edcent",
        url: "https://www.youtube.com/watch?v=mAfUSKsJRSs",
        embedId: "mAfUSKsJRSs",
        topic: "Pembahasan soal asli UTBK literasi Bahasa Indonesia (2023, kisi-kisi masih relevan)"
      },
      {
        title: "Literasi Bahasa Indonesia (Contoh Soal UTBK 2023)",
        channel: "Diduga Bimbel BIC (belum terkonfirmasi)",
        url: "https://www.youtube.com/watch?v=5BluRuxoxKs",
        embedId: "5BluRuxoxKs",
        topic: "Contoh soal UTBK 2023",
        note: "Video tahun 2023; kisi-kisi literasi tidak berubah."
      },
      {
        title: "Video literasi Bahasa Indonesia (artikel Ruangguru: Contoh Soal Literasi BI UTBK-SNBT 2026)",
        channel: "Ruangguru (atribusi dari konteks artikel)",
        url: "https://www.youtube.com/watch?v=bN19ZnLgk2M",
        embedId: "bN19ZnLgk2M",
        topic: "Pemahaman bacaan"
      }
    ],
    links: [
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      },
      {
        label: "Framework/kisi-kisi resmi SNPMB",
        url: "https://framework-snpmb.bppp.kemdikbud.go.id/"
      }
    ]
  },
  {
    id: "lit-bing",
    track: "snbt",
    title: "Literasi Bahasa Inggris",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "30 menit" },
      { label: "Kelompok", value: "Tes Literasi" }
    ],
    intro: "Literasi Bahasa Inggris memakai daftar topik yang sama dengan Literasi Bahasa Indonesia, dalam teks berbahasa Inggris: main idea, inference, reference, vocabulary in context, author's tone and purpose, dan hubungan antarparagraf. Perbanyak kosakata akademik dan latih membaca teks panjang tanpa menerjemahkan kata demi kata.",
    tips: [
      "Vocabulary in context: tebak makna dari kalimat sekitarnya, bukan hafalan kamus.",
      "Reference (it, they, this): cari kata benda terdekat sebelumnya yang masuk akal.",
      "Author's tone: perhatikan kata sifat bermuatan positif/negatif di teks."
    ],
    topics: [
      "Main idea & inti bacaan",
      "Inference (simpulan tersirat)",
      "Vocabulary in context",
      "Reference & pronoun",
      "Author's tone and purpose",
      "Hubungan antarparagraf & struktur teks",
      "Explicit & implicit information",
      "Tema & nilai teks sastra berbahasa Inggris",
      "Teks eksplanatif & argumentatif berbahasa Inggris"
    ],
    videos: [
      {
        title: "MATERI & SOAL PREDIKSI ASLI UTBK LITERASI BAHASA INGGRIS 2027, SAVE NOW! | PART 34",
        channel: "Channel belum terkonfirmasi (tutor: Kak Nico)",
        url: "https://www.youtube.com/watch?v=fzRR6nB3ubI",
        embedId: "fzRR6nB3ubI",
        topic: "Vocabulary in context, explicit & implicit information, author's tone & purpose, struktur teks",
        note: "Judul menyebut 2027, materinya sama dengan kisi-kisi 2026."
      },
      {
        title: "BAHAS SOAL ASLI LITERASI BAHASA INGGRIS, SAVE NOW! | PART 22",
        channel: "Channel belum terkonfirmasi (seri SAVE NOW!)",
        url: "https://www.youtube.com/watch?v=_L7lfJcpDNE",
        embedId: "_L7lfJcpDNE",
        topic: "Main idea, inference, reference, vocabulary in context, jebakan opsi UTBK"
      },
      {
        title: "Literasi Bahasa Inggris (Contoh Soal UTBK 2023)",
        channel: "Diduga Bimbel BIC (belum terkonfirmasi)",
        url: "https://www.youtube.com/watch?v=lYH07yi2IJA",
        embedId: "lYH07yi2IJA",
        topic: "Contoh soal UTBK 2023",
        note: "Video tahun 2023; kisi-kisi literasi tidak berubah."
      }
    ],
    links: [
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      },
      {
        label: "Framework/kisi-kisi resmi SNPMB",
        url: "https://framework-snpmb.bppp.kemdikbud.go.id/"
      }
    ]
  },
  {
    id: "pm",
    track: "snbt",
    title: "Penalaran Matematika (PM)",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "25 menit" },
      { label: "Kelompok", value: "Tes Literasi" }
    ],
    intro: "Penalaran Matematika menekankan penerapan matematika pada konteks nyata: bilangan dan pola, himpunan, aljabar dan fungsi, pengukuran dan geometri, serta data dan ketidakpastian (statistika, pencacahan, peluang). Di Tryout Lulus, PM digabung dengan PK dalam kelompok Kuantitatif. Biasakan menerjemahkan soal cerita menjadi model matematika sebelum menghitung.",
    tips: [
      "Soal cerita: tentukan variabel dan satuan sejak awal agar tidak salah tafsir.",
      "Data & peluang: baca tabel/grafik sampai tuntas sebelum melihat opsi.",
      "Geometri kontekstual: gambar sketsa sederhana untuk melihat hubungan antarunsur."
    ],
    topics: [
      "Bilangan: representasi, sifat urutan, operasi hitung",
      "Himpunan & pola bilangan",
      "Aljabar: bentuk aljabar & aritmetika sosial",
      "Perbandingan & rasio",
      "Persamaan garis lurus & fungsi",
      "Persamaan & pertidaksamaan",
      "Pengukuran & geometri: garis, sudut, bangun datar/ruang",
      "Statistika deskriptif",
      "Aturan pencacahan & teori peluang"
    ],
    videos: [
      {
        title: "PM SNBT 2026 LENGKAP \u2014 100 SOAL Penalaran Matematika (FULL 7 JAM)",
        channel: "Justin Leonardo",
        url: "https://www.youtube.com/watch?v=4Br18HKUThs",
        embedId: "4Br18HKUThs",
        topic: "100 soal PM dari 5 tryout + pembahasan lengkap; modul PDF di deskripsi video"
      },
      {
        title: "SOAL UTBK 2025 PENALARAN MATEMATIKA",
        channel: "Privat Al Faiz",
        url: "https://youtu.be/3yIqIyuYI3Q",
        embedId: "3yIqIyuYI3Q",
        topic: "Pembahasan soal Penalaran Matematika"
      }
    ],
    links: [
      {
        label: "Simulasi UTBK-SNBT 2026 gratis, 160 soal 195 menit (Defantri)",
        url: "https://www.defantri.com/p/simulasi-utbk-snbt-160-soal.html"
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      }
    ]
  },
  {
    id: "sumber-resmi",
    track: "umum",
    title: "Sumber Resmi & Latihan Gratis",
    subtitle: "CPNS & SNBT",
    info: [
      { label: "SKD CPNS 2026", value: "110 soal \xB7 100 menit \xB7 CAT BKN" },
      { label: "UTBK SNBT 2026", value: "7 subtes \xB7 160 soal \xB7 195 menit" }
    ],
    intro: "Tautan resmi dan latihan gratis terpercaya untuk melengkapi belajarmu. Kisi-kisi CPNS 2026 mengacu KepmenPANRB No. 674 Tahun 2026; kisi-kisi SNBT mengacu framework resmi SNPMB. Selalu cek pengumuman terbaru di situs resmi sebelum mendaftar.",
    tips: [
      "Pendaftaran CPNS hanya melalui portal SSCASN BKN \u2014 waspadai situs tiruan.",
      "Simulasi resmi SNPMB tersedia melalui framework SNPMB."
    ],
    topics: [
      "Portal pendaftaran CPNS (SSCASN)",
      "Situs BKN",
      "Situs resmi SNPMB",
      "Framework/kisi-kisi resmi SNPMB",
      "Kisi-kisi SKD CPNS 2026",
      "Kisi-kisi UTBK SNBT",
      "Latihan gratis TWK, TIU, dan Penalaran Umum",
      "Simulasi UTBK-SNBT 160 soal"
    ],
    videos: [],
    links: [
      { label: "Portal pendaftaran CPNS \u2014 SSCASN BKN", url: "https://sscasn.bkn.go.id/" },
      { label: "Badan Kepegawaian Negara (BKN)", url: "https://bkn.go.id/" },
      { label: "Situs Resmi SNPMB", url: "https://snpmb.bppp.kemdikbud.go.id/" },
      {
        label: "Framework/kisi-kisi resmi SNPMB",
        url: "https://framework-snpmb.bppp.kemdikbud.go.id/"
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
        url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp"
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 & passing grade (bewara.co.id)",
        url: "https://bewara.co.id/kisi-kisi-skd-cpns-2026-cek-materi-twk-tiu-tkp-dan-passing-grade-nya"
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      },
      {
        label: "Latihan soal TWK gratis + pembahasan (belajarcpns.id)",
        url: "https://belajarcpns.id/berita/latihan-soal-twk-cpns-pancasila-uud-1945-dan-nkri-pembahasan"
      },
      {
        label: "Contoh soal TIU + pembahasan (bedahskd.id)",
        url: "https://bedahskd.id/contoh-soal-tiu"
      },
      {
        label: "Materi Penalaran Umum UTBK gratis (Zenius)",
        url: "https://www.zenius.net/blog/utbk-tps-penalaran-umum"
      },
      {
        label: "Simulasi UTBK-SNBT 2026 gratis, 160 soal (Defantri)",
        url: "https://www.defantri.com/p/simulasi-utbk-snbt-160-soal.html"
      }
    ]
  }
];
var EXTRA_VIDEOS = {
  twk: [
    {
      title: "SOAL TWK CPNS 2027 MODEL TERBARU",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=k2OdW0eB9wU",
      embedId: "k2OdW0eB9wU",
      topic: "Penalaran TWK model terbaru: pengamalan sila 1, 2, 5, Pasal 29 ayat (2), integritas, sejarah Sarekat Islam"
    },
    {
      title: "TWK CPNS DAN KEDINASAN 2026 IMPLEMENTASI PANCASILA KE-4 DAN KE-5",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=lGc1j7xf_C4",
      embedId: "lGc1j7xf_C4",
      topic: "Implementasi sila ke-4 dan ke-5 dalam soal penalaran TWK"
    },
    {
      title: "SOAL TWK CPNS DAN KEDINASAN 2026 PART 1",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=hAuJsVp5e1U",
      embedId: "hAuJsVp5e1U",
      topic: "Pembahasan soal TWK penalaran (bagian 1 dari seri TWK)"
    }
  ],
  tiu: [
    {
      title: "SOAL TIU CPNS 2027 - PERBANDINGAN SENILAI DAN TAK SENILAI",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=Q_VQbDra88U",
      embedId: "Q_VQbDra88U",
      topic: "Numerik: perbandingan senilai & tak senilai, pekerja-waktu, trik coret cepat"
    },
    {
      title: "TRYOUT FULL 110 SOAL SKD CPNS 2026/2027 SEKALI DUDUK | 100 MENIT + PEMBAHASAN",
      channel: "SiapSKD",
      url: "https://www.youtube.com/watch?v=9_9DR7nUu5I",
      embedId: "9_9DR7nUu5I",
      topic: "Bagian TIU soal 31\u201365: verbal (silogisme, analitis) dan numerik + pembahasan",
      note: "Narasi memakai text-to-speech (AI)."
    }
  ],
  tkp: [
    {
      title: "TRYOUT FULL 110 SOAL SKD CPNS 2026/2027 SEKALI DUDUK | 100 MENIT + PEMBAHASAN",
      channel: "SiapSKD",
      url: "https://www.youtube.com/watch?v=9_9DR7nUu5I",
      embedId: "9_9DR7nUu5I",
      topic: "Bagian TKP soal 66\u2013110: enam aspek TKP + pembahasan bobot jawaban",
      note: "Narasi memakai text-to-speech (AI)."
    }
  ],
  pu: [
    {
      title: "Video Penalaran Umum (tersemat di artikel Bimbel Lavender: Penjelasan dan Contoh Soal UTBK SNBT Penalaran Umum)",
      channel: "Channel belum terkonfirmasi",
      url: "https://www.youtube.com/watch?v=RnUUT7BsPw0",
      embedId: "RnUUT7BsPw0",
      topic: "Penalaran induktif, deduktif, dan kuantitatif"
    }
  ],
  pk: [
    {
      title: "BAHAS MATERI & SOAL PREDIKSI ASLI PENGETAHUAN KUANTITATIF UTBK SNBT 2027 | PART 38",
      channel: "Channel belum terkonfirmasi (tutor: Kak Galuh)",
      url: "https://www.youtube.com/watch?v=CU8achlaxVs",
      embedId: "CU8achlaxVs",
      topic: "Geometri & trigonometri, fungsi kuadrat & linear, diskriminan",
      note: "Judul menyebut 2027, materinya sama dengan kisi-kisi 2026."
    },
    {
      title: "Diketahui segitiga ABC sebangun dengan segitiga FED. Panjang DF sama dengan...",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=p2_hRPFINBo",
      embedId: "p2_hRPFINBo",
      topic: "Kesebangunan segitiga, perbandingan sisi bersesuaian, Pythagoras (soal asli UTBK, Prosus INTEN)"
    },
    {
      title: "Video matriks (seri soal asli UTBK Pengetahuan Kuantitatif, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=6Z2I16dMLJA",
      embedId: "6Z2I16dMLJA",
      topic: "Matriks"
    },
    {
      title: "Video kecukupan data & garis (seri soal asli UTBK Pengetahuan Kuantitatif, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=Ksr7x9ssHRg",
      embedId: "Ksr7x9ssHRg",
      topic: "Kecukupan data (data sufficiency) dan persamaan garis"
    },
    {
      title: "Video persamaan kuadrat & fungsi (seri soal asli UTBK Pengetahuan Kuantitatif, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=e8ce54bIA0U",
      embedId: "e8ce54bIA0U",
      topic: "Persamaan kuadrat dan fungsi"
    },
    {
      title: "Video 20 soal TO-1 Prosus INTEN (Pengetahuan Kuantitatif)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=XK6YKfNDdD4",
      embedId: "XK6YKfNDdD4",
      topic: "Pembahasan 20 soal tryout Pengetahuan Kuantitatif"
    }
  ],
  "lit-bi": [
    {
      title: "PEMBAHASAN SOAL LKTO SNBT 2 | LITERASI BAHASA INDONESIA (Kuasai Soal yang Sering Keluar!)",
      channel: "Channel belum terkonfirmasi",
      url: "https://www.youtube.com/watch?v=tpW_ny-pBh0",
      embedId: "tpW_ny-pBh0",
      topic: "Trik memahami teks, menemukan ide pokok, dan soal jebakan Literasi BI"
    }
  ],
  "lit-bing": [
    {
      title: "Video literasi Bahasa Inggris (artikel Ruangguru: Contoh Soal Literasi Bahasa Inggris UTBK-SNBT 2026)",
      channel: "Ruangguru (atribusi dari konteks artikel)",
      url: "https://www.youtube.com/watch?v=qKbKTSPlqsk",
      embedId: "qKbKTSPlqsk",
      topic: "Pemahaman bacaan berbahasa Inggris"
    },
    {
      title: "Video literasi Bahasa Inggris (artikel Ruangguru: Contoh Soal Literasi Bahasa Inggris UTBK-SNBT 2026)",
      channel: "Ruangguru (atribusi dari konteks artikel)",
      url: "https://www.youtube.com/watch?v=wabTpV_077w",
      embedId: "wabTpV_077w",
      topic: "Pemahaman bacaan berbahasa Inggris"
    }
  ],
  pm: [
    {
      title: "Diketahui segitiga ABC sebangun dengan segitiga FED. Panjang DF sama dengan...",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=p2_hRPFINBo",
      embedId: "p2_hRPFINBo",
      topic: "Geometri kontekstual: kesebangunan segitiga & Pythagoras langkah demi langkah"
    },
    {
      title: "Video persamaan kuadrat & fungsi (seri soal asli UTBK, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=e8ce54bIA0U",
      embedId: "e8ce54bIA0U",
      topic: "Aljabar & fungsi untuk soal Penalaran Matematika"
    },
    {
      title: "Video kecukupan data & garis (seri soal asli UTBK, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=Ksr7x9ssHRg",
      embedId: "Ksr7x9ssHRg",
      topic: "Persamaan garis lurus dan kecukupan data"
    }
  ]
};
var SECTIONS = {
  twk: [
    {
      heading: "Pancasila: bunyi, lambang, dan pengamalan tiap sila",
      body: "Soal TWK jarang berhenti di hafalan bunyi sila. Pola yang sering keluar: diberi contoh perilaku, lalu ditanya sila yang paling tepat. Kuncinya kenali kata kunci tiap sila \u2014 sila 1 soal ketuhanan dan toleransi beragama, sila 2 kemanusiaan dan keadilan terhadap sesama, sila 3 persatuan dan kepentingan bangsa di atas golongan, sila 4 musyawarah dan perwakilan, sila 5 keadilan sosial dan kesejahteraan bersama.",
      points: [
        "Lambang: bintang (1), rantai (2), pohon beringin (3), kepala banteng (4), padi dan kapas (5).",
        "Rumusan resmi Pancasila ada di Pembukaan UUD 1945 alinea keempat, disahkan PPKI 18 Agustus 1945.",
        "1 Juni 1945 = pidato Soekarno (Hari Lahir Pancasila); 22 Juni 1945 = Piagam Jakarta; jangan tertukar.",
        "Jika dua sila terasa cocok, pilih yang kata kuncinya paling spesifik disebut di soal."
      ],
      sync: "Di tryout CPNS, soal TWK tentang sila, lambang, dan tanggal-tanggal ini muncul di tryout gratis maupun lengkap \u2014 persis pola kata kunci di atas."
    },
    {
      heading: "UUD 1945: pasal-pasal kunci yang wajib hafal",
      body: "Tidak perlu hafal seluruh pasal. Fokus pasal yang berulang kali ditanyakan: Pasal 1 (bentuk negara, kedaulatan rakyat, negara hukum), 25A (negara kepulauan), 26\u201327 (warga negara), 28A\u201328J (HAM), 29 (agama), 30 (pertahanan), 31 (pendidikan), 33 (perekonomian), 34 (kesejahteraan sosial), dan 37 (perubahan UUD).",
      points: [
        "Pasal 1 ayat (1) kesatuan berbentuk republik; ayat (2) kedaulatan rakyat; ayat (3) negara hukum.",
        "Amandemen dilakukan 4 kali: 1999, 2000, 2001, 2002. Pembukaan tidak ikut diubah.",
        "Mahkamah Konstitusi menguji undang-undang terhadap UUD (Pasal 24C); Mahkamah Agung menguji peraturan di bawah undang-undang.",
        "Anggaran pendidikan minimal 20% APBN/APBD ada di Pasal 31 ayat (4)."
      ],
      sync: "Soal tryout TWK banyak menanyakan bunyi dan isi pasal-pasal ini secara langsung, jadi daftar di atas adalah contekan yang paling menghemat waktu."
    },
    {
      heading: "NKRI, Wawasan Nusantara, dan Bhinneka Tunggal Ika",
      body: "NKRI adalah negara kesatuan berbentuk republik dan negara kepulauan berciri Nusantara (Pasal 25A), ditegaskan Deklarasi Djuanda 13 Desember 1957 bahwa laut di antara pulau-pulau adalah bagian wilayah Indonesia. Wawasan Nusantara adalah cara pandang bangsa tentang diri dan lingkungannya sebagai satu kesatuan. Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular.",
      points: [
        "Deklarasi Djuanda = tonggak konsep negara kepulauan (archipelagic state).",
        "Sumpah Pemuda 28 Oktober 1928: satu tanah air, satu bangsa, satu bahasa (Indonesia).",
        "Soal situasi kebhinekaan: pilih jawaban yang merangkul perbedaan, bukan menyeragamkan."
      ],
      sync: "Topik ini muncul di tryout sebagai soal fakta (Djuanda, Sutasoma, Sumpah Pemuda) dan soal situasi toleransi."
    },
    {
      heading: "Nasionalisme, integritas, dan bela negara dalam soal situasi",
      body: "Tiga komponen ini hampir selalu berbentuk cerita pendek. Nasionalisme = mengutamakan kepentingan bangsa; integritas = jujur dan konsisten meski tidak diawasi; bela negara = kerelaan berkorban dan menjaga keutuhan wilayah sesuai profesi masing-masing, bukan hanya urusan militer. Jawaban terbaik biasanya yang aktif dan mengorbankan kepentingan pribadi/golongan.",
      points: [
        "Hindari opsi yang menguntungkan diri sendiri, keluarga, atau kelompok tertentu.",
        "Integritas diuji lewat gratifikasi, titip absen, dan manipulasi data \u2014 tolak dan laporkan lewat jalur resmi.",
        "Bela negara masa kini termasuk melawan hoaks dan menjaga persatuan di ruang digital."
      ],
      sync: "Soal situasi TWK di tryout lengkap memakai pola ini; strategi kata kunci yang sama juga membantu menjawab TKP."
    }
  ],
  tiu: [
    {
      heading: "Verbal: silogisme dan kesimpulan yang pasti",
      body: "Silogisme menguji kesimpulan yang PASTI benar dari premis, bukan yang mungkin benar. Trik cepat: cari kata penghubung kedua premis, perhatikan kata semua/sebagian/tidak ada. Jika premis hanya bicara sebagian, kesimpulan semua hampir pasti salah. Pola jika-maka: kontraposisi selalu sah (jika A maka B, tidak B berarti tidak A), kebalikannya tidak sah.",
      points: [
        "Semua A adalah B + sebagian C adalah A \u2192 sebagian C adalah B (pasti).",
        "Jika A maka B + tidak B \u2192 tidak A (modus tollens, pasti).",
        "Jangan tambahkan pengetahuan umum di luar premis.",
        "Analogi kata: tentukan dulu hubungan pasangan pertama (fungsi, sebab-akibat, bagian-keseluruhan), baru cocokkan."
      ],
      sync: "Soal TIU verbal di tryout meliputi sinonim, analogi (mis. Pena : Menulis), pengelompokan kata, dan silogisme \u2014 kerjakan dengan aturan pasti di atas."
    },
    {
      heading: "Numerik: deret angka langkah demi langkah",
      body: "Urutan cek deret: (1) selisih antar suku, (2) rasio (kali/bagi), (3) selisih dari selisih, (4) pola selang-seling suku ganjil dan genap dipisah, (5) pola kuadrat/kubik ditambah konstanta. Contoh 3, 6, 11, 18, 27: selisihnya 3, 5, 7, 9 (naik 2), jadi selisih berikutnya 11 dan suku berikutnya 38.",
      points: [
        "Deret menurun cepat seperti 81, 27, 9, 3 biasanya dibagi 3 tiap langkah.",
        "Jika selisih berantakan, pisahkan posisi ganjil dan genap \u2014 sering ada dua pola sederhana.",
        "Tulis selisih di bawah deret; jangan menghitung di kepala saja."
      ],
      sync: "Deret angka selalu ada di tryout TIU gratis dan lengkap; metode cek berurutan ini membuat soal deret selesai di bawah satu menit."
    },
    {
      heading: "Numerik: perbandingan, persen, dan soal cerita",
      body: "Perbandingan senilai: satu naik, yang lain ikut naik (harga dan jumlah barang). Perbandingan tak senilai: satu naik, yang lain turun (pekerja dan waktu selesai). Soal cerita jarak-kecepatan-waktu memakai jarak = kecepatan \xD7 waktu. Aritmetika sosial: untung/rugi dan diskon selalu dihitung dari harga awal, bukan harga akhir.",
      points: [
        "Pekerja bertambah \u2192 waktu berkurang: kalikan pekerja \xD7 waktu sebagai total pekerjaan.",
        "Diskon bertingkat tidak bisa dijumlahkan langsung; hitung bertahap.",
        "KPK untuk kejadian berulang bersamaan; FPB untuk membagi rata sebanyak-banyaknya.",
        "Sederhanakan pecahan dan persen sebelum mengalikan angka besar."
      ],
      sync: "Soal cerita TIU di tryout (kecepatan, FPB, untung-rugi, perbandingan) semuanya memakai empat pola ini."
    },
    {
      heading: "Figural: serial, analogi, dan matriks gambar",
      body: "Soal figural menilai perubahan bentuk: rotasi, jumlah elemen, posisi, dan arsiran. Periksa satu aspek dalam satu waktu. Pada matriks 3\xD73, baca pola per baris dulu, lalu per kolom; biasanya jumlah atau gabungan dua gambar pertama menghasilkan gambar ketiga.",
      points: [
        "Serial gambar: ikuti satu objek bergerak, abaikan objek lain dulu.",
        "Analogi gambar: temukan aturan gambar 1 ke 2, terapkan persis ke gambar 3.",
        "Ketidaksamaan gambar: cari aturan yang dipenuhi empat opsi, satu yang menyimpang adalah jawaban."
      ],
      sync: "Tryout TIU berbasis teks, jadi figural dilatih lewat video figural di halaman ini agar tetap siap menghadapi CAT asli."
    }
  ],
  tkp: [
    {
      heading: "Cara membaca bobot TKP 1 sampai 5",
      body: "Tidak ada jawaban salah mutlak di TKP; tiap opsi berbobot 1\u20135 dan kosong bernilai 0, jadi jangan pernah mengosongkan. Bobot 5 hampir selalu: proaktif menyelesaikan masalah, empatik, mematuhi aturan, dan menjaga hubungan baik. Bobot 1 biasanya pasif, menghindar, menyalahkan orang lain, atau melanggar aturan.",
      points: [
        "Target aman passing grade 166 dari 45 soal = rata-rata bobot di atas 3,7 per soal.",
        "Opsi yang baik tapi melanggar prosedur biasanya hanya berbobot 3\u20134.",
        "Opsi menunggu perintah/diam hampir tidak pernah berbobot 5."
      ],
      sync: "Di tryout, pembahasan TKP menampilkan bobot tiap opsi \u2014 gunakan untuk melatih intuisi memilih bobot 5."
    },
    {
      heading: "Pelayanan publik dan jejaring kerja",
      body: "Pelayanan publik: dahulukan kebutuhan warga, jelaskan prosedur dengan ramah, beri solusi atau alternatif yang sah. Jejaring kerja: aktif membangun dan merawat relasi, terbuka pada ide rekan berbeda latar belakang, dan menyelesaikan konflik dengan komunikasi, bukan menghindar.",
      points: [
        "Warga marah: dengarkan, empati, jelaskan, tawarkan jalan keluar sesuai aturan.",
        "Antrean dan berkas kurang: bantu cek kelengkapan, jangan terima berkas tidak lengkap demi kasihan.",
        "Konflik tim: ajak bicara langsung dan fokus pada masalah, bukan pribadi."
      ],
      sync: "Skenario antrean, keluhan warga, dan kerja tim adalah soal TKP terbanyak di tryout CPNS."
    },
    {
      heading: "Profesionalisme, TIK, dan sosial budaya",
      body: "Profesionalisme: tanggung jawab, disiplin, mengakui dan memperbaiki kesalahan, menolak gratifikasi. Teknologi informasi: mau belajar sistem baru, menjaga keamanan data dan kata sandi. Sosial budaya: menghormati adat setempat dan beradaptasi tanpa memaksakan kebiasaan sendiri.",
      points: [
        "Ditawari imbalan untuk memenangkan tender: tolak dan laporkan \u2014 itu bobot 5 integritas.",
        "Gagal mencapai target: evaluasi penyebab dan perbaiki, bukan menyalahkan keadaan.",
        "Sistem digital baru: pelajari dan bantu rekan yang kesulitan."
      ],
      sync: "Soal gratifikasi, kegagalan target, dan adaptasi teknologi muncul berulang di tryout TKP lengkap."
    },
    {
      heading: "Anti radikalisme: aktif, tenang, lewat jalur resmi",
      body: "Jawaban terbaik anti radikalisme bersifat aktif mencegah penyebaran konten intoleran, tetap tenang dan tidak membalas dengan kebencian, serta memakai jalur resmi bila berlanjut. Diam saja atau keluar grup biasanya berbobot rendah karena tidak menyelesaikan masalah.",
      points: [
        "Konten provokatif di grup kantor: ingatkan dengan sopan, jangan ikut menyebar, laporkan bila berlanjut.",
        "Cek kebenaran informasi sebelum menanggapi atau meneruskan.",
        "Ajak dialog dan beri pemahaman kebangsaan, bukan memusuhi orangnya."
      ],
      sync: "Skenario grup percakapan dan ujaran kebencian adalah pola soal anti radikalisme di tryout."
    }
  ],
  pu: [
    {
      heading: "Induktif: kesesuaian pernyataan dan sebab-akibat",
      body: "Soal induktif memberi stimulus berisi fakta, lalu menanyakan pernyataan yang sesuai, memperkuat, atau memperlemah. Jawaban yang benar harus didukung stimulus; opsi yang benar secara umum tetapi tidak disebut di stimulus adalah jebakan. Untuk sebab-akibat, pastikan hubungan yang ditanyakan memang dinyatakan, bukan sekadar dua hal terjadi bersamaan.",
      points: [
        "Tandai kata kunci stimulus: semua, sebagian, cenderung, meningkat.",
        "Opsi dengan kata mutlak (selalu, pasti, tidak pernah) sering salah kecuali stimulus menyatakannya.",
        "Memperlemah = membuat kesimpulan stimulus kurang meyakinkan, bukan membantah topik lain."
      ],
      sync: "Soal Penalaran Umum di tryout SNBT memakai stimulus pendek dengan pola sesuai/memperlemah seperti ini."
    },
    {
      heading: "Deduktif: simpulan logis dan penalaran analitik",
      body: "Deduktif sama seperti silogisme TIU: kesimpulan harus pasti. Penalaran analitik menanyakan urutan, posisi, atau jadwal dari sekumpulan syarat \u2014 buat tabel atau urutan coretan, masukkan syarat yang paling pasti dulu, lalu eliminasi opsi yang melanggar satu syarat saja.",
      points: [
        "Jika semua A adalah B dan X bukan B, maka X bukan A.",
        "Soal urutan: tulis posisi 1\u20135, coret kemungkinan yang dilarang syarat.",
        "Satu opsi gugur cukup dengan satu syarat yang dilanggar."
      ],
      sync: "Simpulan logis dan urutan posisi muncul di soal Penalaran Umum tryout gratis maupun lengkap."
    },
    {
      heading: "Kuantitatif dasar: pola, perbandingan kuantitas, aritmetika",
      body: "Bagian kuantitatif PU memakai matematika dasar: pola bilangan, operasi hitung, persen, dan perbandingan dua kuantitas. Sederhanakan kedua nilai ke bentuk yang sama sebelum membandingkan, misalnya pecahan, desimal, dan persen diubah semua menjadi desimal.",
      points: [
        "Pola 4, 9, 16, 25, 36 adalah kuadrat 2\xB2 sampai 6\xB2, berikutnya 49.",
        "Pola 3, 7, 15, 31, 63: tiap suku = suku sebelumnya \xD7 2 + 1.",
        "Soal umur: buat persamaan dari selisih dan jumlah, selesaikan bertahap."
      ],
      sync: "Pola bilangan dan soal umur/perbandingan adalah soal kuantitatif PU yang berulang di tryout."
    }
  ],
  pk: [
    {
      heading: "Aljabar dan fungsi: komposisi, invers, persamaan",
      body: "Fungsi komposisi dikerjakan dari fungsi terdalam: (f\u2218g)(x) berarti masukkan g(x) ke f. Invers menukar peran x dan y lalu menyelesaikan untuk y. Persamaan linear satu variabel diselesaikan dengan memindahkan suku: kumpulkan x di satu sisi, konstanta di sisi lain.",
      points: [
        "Jika 3x + 7 = 25, maka 3x = 18 dan x = 6.",
        "Invers fungsi rasional: perhatikan penyebut tidak boleh nol (domain).",
        "Operasi khusus: ikuti definisi simbol di soal persis, jangan pakai arti biasa."
      ],
      sync: "Soal Kuantitatif tryout SNBT mencakup persamaan linear, fungsi, dan operasi khusus dengan pola ini."
    },
    {
      heading: "Geometri dan trigonometri dasar",
      body: "Kesebangunan: sisi bersesuaian sebanding; tentukan pasangan sudut yang sama dulu. Pythagoras untuk segitiga siku-siku: sisi miring\xB2 = jumlah kuadrat kedua sisi lain. Trigonometri sudut lancip: sin = depan/miring, cos = samping/miring, tan = depan/samping; jika sin \u03B8 = 3/5 maka cos \u03B8 = 4/5.",
      points: [
        "Segitiga 3-4-5 dan kelipatannya paling sering muncul; hafalkan.",
        "Gambar sketsa dan tandai sisi yang diketahui sebelum menghitung.",
        "Pertidaksamaan dua variabel: arsir daerah penyelesaian, uji satu titik."
      ],
      sync: "Soal geometri dan trigonometri dasar ada di kelompok Kuantitatif tryout; video kesebangunan di halaman ini membahasnya langkah demi langkah."
    },
    {
      heading: "Statistika, peluang, dan kecukupan data",
      body: "Mean = jumlah data dibagi banyak data; median = nilai tengah setelah diurutkan; modus = yang paling sering muncul. Peluang = kejadian yang dicari dibagi seluruh kemungkinan. Kecukupan data: nilai pernyataan (1) sendiri, lalu (2) sendiri, baru gabungan \u2014 jangan langsung menggabungkan.",
      points: [
        "Peluang kartu As dari 52 kartu = 4/52 = 1/13.",
        "Perubahan mean: hitung total lama, tambah/kurang data, bagi jumlah baru.",
        "Kecukupan data gugur jika satu pernyataan memberi dua jawaban berbeda."
      ],
      sync: "Peluang, statistika, dan kecukupan data adalah tipe soal Kuantitatif yang muncul di tryout lengkap."
    }
  ],
  "lit-bi": [
    {
      heading: "Inti bacaan dan gagasan utama",
      body: "Gagasan utama adalah hal yang dibicarakan seluruh paragraf, bukan detail salah satu kalimat. Baca kalimat pertama dan terakhir tiap paragraf untuk memetakan teks dengan cepat, lalu uji opsi: opsi yang hanya menyebut contoh atau detail biasanya bukan gagasan utama.",
      points: [
        "Opsi terlalu sempit (hanya satu detail) dan terlalu luas (melebihi teks) sama-sama salah.",
        "Judul yang tepat mencakup isi keseluruhan teks.",
        "Baca pertanyaan dulu, baru pindai teks mencari kata kuncinya."
      ],
      sync: "Soal Literasi tryout selalu diawali pertanyaan inti bacaan/main idea dari teks yang diberikan."
    },
    {
      heading: "Inferensi, fakta-opini, dan makna kata",
      body: "Inferensi yang benar didukung teks meski tidak tertulis persis. Fakta dapat diverifikasi; opini mengandung penilaian penulis. Makna kontekstual kata diuji dengan mengganti kata itu memakai tiap opsi ke dalam kalimat \u2014 yang membuat kalimat tetap masuk akal adalah jawabannya.",
      points: [
        "Kata penanda opini: seharusnya, sebaiknya, sangat, paling, diduga.",
        "Inferensi yang menambahkan informasi baru dari luar teks adalah jebakan.",
        "Sebab-akibat dalam teks eksplanatif ditandai karena, sehingga, akibatnya."
      ],
      sync: "Pertanyaan makna kata, simpulan, dan pernyataan yang sesuai teks adalah pola tetap soal Literasi tryout."
    },
    {
      heading: "Teks argumentatif dan ulasan",
      body: "Pada teks argumentatif, bedakan gagasan pendirian penulis dari fakta pendukungnya. Soal sering menanyakan data yang relevan/tidak relevan dengan pendirian itu. Pada teks ulasan, nilai kelengkapan dan keakuratan paparan: apakah ulasan menyebut kelebihan, kekurangan, dan simpulan secara seimbang.",
      points: [
        "Fakta relevan = langsung mendukung atau melemahkan pendirian penulis.",
        "Sikap penulis terlihat dari pilihan kata bermuatan positif/negatif.",
        "Hubungan antarparagraf: penambahan, pertentangan, sebab-akibat, contoh."
      ],
      sync: "Teks argumentatif dan eksplanatif saintek/sosial-humaniora dipakai bergantian di soal Literasi tryout."
    }
  ],
  "lit-bing": [
    {
      heading: "Main idea, detail, and inference",
      body: "Strateginya sama dengan Literasi BI, hanya bahasanya Inggris. Main idea mencakup seluruh teks; detail questions jawabannya tertulis di teks (cari kata kunci yang sama); inference harus didukung teks. Jangan menerjemahkan kata demi kata \u2014 tangkap maksud tiap paragraf.",
      points: [
        "Detail: pindai teks mencari nama, angka, atau kata kunci dari pertanyaan.",
        "Inference yang benar tidak menambah fakta baru.",
        "Except/NOT questions: tiga opsi benar menurut teks, satu yang menyimpang adalah jawaban."
      ],
      sync: "Teks bahasa Inggris di soal Literasi tryout menanyakan main idea, detail, dan inference dengan pola ini."
    },
    {
      heading: "Vocabulary in context and reference",
      body: "Makna kata ditebak dari kalimat sekitarnya: cari kata penjelas, contoh, atau lawan kata di kalimat yang sama. Reference (it, they, this, those) merujuk kata benda terdekat sebelumnya yang masuk akal secara makna dan jumlah (tunggal/jamak).",
      points: [
        "Ganti kata yang ditanyakan dengan tiap opsi; pilih yang kalimatnya tetap wajar.",
        "Akhiran -s pada kata kerja membantu menentukan subjek tunggal.",
        "Kata penghubung however/although menandai pertentangan makna."
      ],
      sync: "Soal vocabulary dan reference muncul di hampir setiap teks Inggris pada tryout Literasi."
    },
    {
      heading: "Author's tone, purpose, and text structure",
      body: "Tone adalah sikap penulis (positive, critical, neutral, informative) yang terlihat dari kata sifat bermuatan. Purpose adalah tujuan teks: to inform, to persuade, to explain, to entertain. Struktur teks ditanyakan lewat fungsi paragraf: pembuka, contoh, bantahan, simpulan.",
      points: [
        "Teks berisi data dan penjelasan netral \u2192 tone informative/objective.",
        "Ajakan dan kata should/must \u2192 purpose to persuade.",
        "Paragraf sesudahnya biasanya melanjutkan topik kalimat terakhir teks."
      ],
      sync: "Pertanyaan sikap/tujuan penulis dan kelanjutan paragraf adalah tipe soal tetap Literasi Inggris di tryout."
    }
  ],
  pm: [
    {
      heading: "Menerjemahkan soal cerita menjadi model matematika",
      body: "Penalaran Matematika menilai penerapan, bukan hafalan rumus. Langkah tetap: tentukan yang diketahui dan ditanya, beri variabel, tulis hubungan dalam persamaan, baru hitung. Aritmetika sosial (untung, rugi, diskon, bunga) dan perbandingan adalah konteks yang paling sering dipakai.",
      points: [
        "Harga jual rugi 10% dari Rp150.000 = 90% \xD7 150.000 = Rp135.000.",
        "Perbandingan senilai untuk harga-jumlah; tak senilai untuk pekerja-waktu.",
        "Satuan harus sama sebelum dibandingkan (km/jam, menit, persen)."
      ],
      sync: "Soal cerita aritmetika sosial dan perbandingan ada di kelompok Kuantitatif tryout SNBT."
    },
    {
      heading: "Bilangan, pola, himpunan, dan aljabar kontekstual",
      body: "Pola bilangan dicari dari selisih, rasio, atau bentuk kuadrat. Himpunan memakai diagram Venn untuk irisan dan gabungan. Persamaan garis lurus y = mx + c: m adalah kemiringan; dua garis sejajar kemiringannya sama, tegak lurus hasil kali kemiringannya \u22121.",
      points: [
        "Soal himpunan: mulai dari irisan semua kelompok di tengah diagram.",
        "Fungsi dari tabel: cari pola perubahan y terhadap x.",
        "Pertidaksamaan: balik tanda jika dikali/dibagi bilangan negatif."
      ],
      sync: "Pola bilangan dan aljabar kontekstual menyatu dengan soal Kuantitatif tryout; materi ini memperkuatnya."
    },
    {
      heading: "Geometri kontekstual dan data & peluang",
      body: "Pengukuran dan geometri muncul sebagai luas, keliling, volume, dan kesebangunan dalam konteks nyata \u2014 gambar sketsa sederhana sangat membantu. Data dan ketidakpastian mencakup membaca tabel/grafik, statistika deskriptif, aturan pencacahan, dan peluang.",
      points: [
        "Baca judul, satuan, dan keterangan tabel/grafik sampai tuntas sebelum melihat opsi.",
        "Pencacahan: kalikan banyak pilihan tiap tahap jika semua tahap wajib dipilih.",
        "Peluang komplemen: 1 dikurangi peluang kejadian lawannya, sering lebih cepat."
      ],
      sync: "Geometri dan peluang kontekstual adalah bagian soal Kuantitatif tryout yang paling terbantu sketsa dan tabel."
    }
  ],
  ppu: [
    {
      heading: "Ide pokok makna dan kesesuaian wacana",
      body: "PPU menguji pemahaman kata dan wacana: ide pokok, makna kata dan bentuk kata, kesesuaian isi wacana, hubungan antarparagraf, dan sinonim. Karena waktunya hanya 15 menit untuk 20 soal, biasakan membaca pertanyaan dulu lalu mencari kalimat yang relevan.",
      points: [
        "Hubungan antarparagraf: penambahan, pertentangan, sebab-akibat, perincian.",
        "Kalimat tidak logis biasanya mengandung kata yang bertentangan dengan konteks.",
        "Makna bertingkat (hipernim-hiponim): kata yang lebih luas mencakup kata yang lebih sempit."
      ],
      sync: "PPU belum punya soal khusus di tryout; materi ini memperkuat soal Literasi Bahasa Indonesia yang ada."
    },
    {
      heading: "Kata berpasangan tetap dan bentuk kata",
      body: "Kata majemuk/kata berpasangan tetap membentuk makna baru dan tidak bisa disisipi kata lain, misalnya rumah sakit dan meja hijau (pengadilan). Berbeda dengan frasa yang unsur-unsurnya masih bisa dipisah tanpa mengubah makna. Soal juga menanyakan imbuhan yang tepat dan kata baku.",
      points: [
        "Kata majemuk tidak dapat disisipi kata di tengahnya.",
        "Kata baku yang sering keliru: aktivitas, praktik, risiko, analisis, izin, jadwal.",
        "Imbuhan me-...-kan dan me-...-i berbeda fungsi; perhatikan objek kalimatnya."
      ],
      sync: "Pemahaman bentuk kata membantu soal makna kata pada Literasi tryout dan subtes PPU UTBK asli."
    }
  ],
  pbm: [
    {
      heading: "Kalimat efektif: hemat, jelas, dan sepadan",
      body: "Kalimat efektif punya subjek dan predikat yang jelas, hemat kata, dan tidak ambigu. Jebakan tersering: kata depan (bagi, dalam, menurut, tentang) di depan subjek sehingga kalimat kehilangan subjek; pemborosan seperti para siswa-siswa dan saling ... satu sama lain; serta rincian yang tidak sejajar bentuknya.",
      points: [
        "Bagi semua mahasiswa harus membayar \u2192 Semua mahasiswa harus membayar.",
        "Para sudah bermakna jamak, tidak perlu pengulangan kata.",
        "Rincian sejajar: semua nomina atau semua verba, jangan dicampur."
      ],
      sync: "PBM belum punya soal khusus di tryout; kemampuan menyunting ini memperkuat soal Literasi Bahasa Indonesia."
    },
    {
      heading: "Ejaan, kata baku, dan konjungsi",
      body: "Soal PBM menanyakan penulisan sesuai EYD dan kata baku KBBI: kerja sama (dipisah), di sana (kata depan dipisah), memengaruhi, aktivitas, praktik. Konjungsi dipilih menurut hubungan makna: sehingga untuk akibat, tetapi untuk pertentangan, atau untuk pilihan, karena untuk sebab.",
      points: [
        "Di- sebagai awalan ditulis serangkai (dibaca); di sebagai kata depan dipisah (di rumah).",
        "Huruf kapital untuk nama orang, lembaga, dan awal kalimat \u2014 bukan kata umum.",
        "Tanda koma sebelum kata penghubung pertentangan dalam kalimat majemuk."
      ],
      sync: "Ketepatan ejaan dan konjungsi adalah bekal langsung untuk subtes PBM UTBK dan membaca teks Literasi tryout."
    },
    {
      heading: "Kepaduan wacana dan simpulan",
      body: "Paragraf yang padu punya satu ide pokok dan kalimat-kalimat yang saling berhubungan. Soal menanyakan kalimat yang tidak padu, urutan kalimat yang tepat, dan simpulan isi bacaan. Cari kata penghubung dan pengulangan kata kunci antar kalimat untuk menentukan urutan.",
      points: [
        "Kalimat yang topiknya menyimpang dari ide pokok adalah yang tidak padu.",
        "Kata ini/itu/tersebut biasanya merujuk kalimat sebelumnya.",
        "Simpulan tidak boleh lebih luas dari isi bacaan."
      ],
      sync: "Kepaduan dan simpulan adalah pola yang sama dengan soal inti bacaan pada Literasi tryout."
    }
  ]
};
var SYNC_NOTES = {
  twk: "Materi TWK ini sinkron dengan soal TWK di Tryout CPNS Gratis (8 soal) dan Paket 1\u20135 (30 soal per paket): sila Pancasila, pasal UUD 1945, NKRI, dan soal situasi kebangsaan.",
  tiu: "Materi TIU ini sinkron dengan soal TIU di Tryout CPNS Gratis (8 soal) dan Paket 1\u20135 (35 soal per paket): verbal, deret angka, perbandingan, dan soal cerita.",
  tkp: "Materi TKP ini sinkron dengan soal TKP di Tryout CPNS Gratis (8 soal) dan Paket 1\u20135 (45 soal per paket) yang berbobot 1\u20135 tiap opsi.",
  pu: "Materi Penalaran Umum ini sinkron dengan soal Penalaran Umum di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  pk: "Materi Pengetahuan Kuantitatif ini sinkron dengan kelompok soal Kuantitatif di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  "lit-bi": "Materi Literasi Bahasa Indonesia ini sinkron dengan kelompok soal Literasi di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  "lit-bing": "Materi Literasi Bahasa Inggris ini sinkron dengan teks bahasa Inggris pada kelompok soal Literasi di Tryout SNBT Gratis dan Lengkap.",
  pm: "Materi Penalaran Matematika ini sinkron dengan kelompok soal Kuantitatif di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  ppu: "PPU adalah subtes resmi UTBK (20 soal, 15 menit). Di Tryout Lulus belum ada soal PPU khusus; materi ini memperkuat soal Literasi Bahasa Indonesia.",
  pbm: "PBM adalah subtes resmi UTBK (20 soal, 25 menit). Di Tryout Lulus belum ada soal PBM khusus; materi ini memperkuat soal Literasi Bahasa Indonesia."
};
var EXTRA_PAGES = [
  {
    id: "ppu",
    track: "snbt",
    title: "Pengetahuan & Pemahaman Umum (PPU)",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "15 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" }
    ],
    intro: "PPU menguji ide pokok makna, kata dan bentuk kata, kesesuaian wacana, hubungan antarparagraf, dan sinonim. Waktunya paling singkat di antara subtes TPS, jadi kecepatan membaca pertanyaan dan menemukan kalimat kunci sangat menentukan.",
    tips: [
      "Baca pertanyaan dulu; waktu rata-rata hanya 45 detik per soal.",
      "Untuk makna kata, uji opsi dengan menggantinya ke dalam kalimat.",
      "Hubungan antarparagraf ditentukan kata penghubung di awal paragraf kedua."
    ],
    topics: [
      "Ide pokok makna wacana",
      "Kata & bentuk kata (imbuhan, kata majemuk)",
      "Kesesuaian isi wacana",
      "Hubungan antarparagraf",
      "Sinonim & makna bertingkat (hipernim-hiponim)",
      "Kalimat tidak logis dalam bacaan"
    ],
    videos: [
      {
        title: "Video PPU (tersemat di artikel Bimbel Lavender: Pengetahuan dan Pemahaman Umum UTBK SNBT)",
        channel: "Channel belum terkonfirmasi",
        url: "https://www.youtube.com/watch?v=ukqfxGIa_9g",
        embedId: "ukqfxGIa_9g",
        topic: "Penjelasan subtes Pengetahuan dan Pemahaman Umum"
      }
    ],
    links: [
      {
        label: "Contoh soal PPU UTBK + tips mengerjakannya (Zenius)",
        url: "https://zenius.net/blog/contoh-soal-ppu-utbk/"
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      }
    ]
  },
  {
    id: "pbm",
    track: "snbt",
    title: "Pemahaman Bacaan & Menulis (PBM)",
    subtitle: "SNBT \xB7 UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "25 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" }
    ],
    intro: "PBM menggabungkan memahami teks dan menyunting tulisan: ide pokok, kepaduan wacana, kalimat efektif, ejaan dan konjungsi, makna kata, bentuk kata, dan simpulan. Ini subtes yang paling cepat naik nilainya dengan latihan menyunting kalimat.",
    tips: [
      "Cari subjek dan predikat dulu; kalimat tanpa subjek pasti tidak efektif.",
      "Buang kata yang maknanya sudah tercakup kata lain.",
      "Hafalkan kata baku yang sering keliru: aktivitas, praktik, risiko, analisis."
    ],
    topics: [
      "Ide pokok bacaan",
      "Kepaduan wacana & urutan kalimat",
      "Kalimat efektif",
      "Ejaan & huruf kapital",
      "Konjungsi yang tepat",
      "Makna kata & bentuk kata",
      "Simpulan isi bacaan"
    ],
    videos: [
      {
        title: "Pemahaman Bacaan & Menulis (PBM) bersama Nav Bibin | IO PATH",
        channel: "IO PATH",
        url: "https://www.youtube.com/watch?v=rYTdpDZeeaE",
        embedId: "rYTdpDZeeaE",
        topic: "Materi & trik cepat PBM topik huruf kapital"
      },
      {
        title: "Video PBM (tersemat di artikel Bimbel Lavender: Pemahaman Bacaan dan Menulis SNBT UTBK)",
        channel: "Channel belum terkonfirmasi",
        url: "https://www.youtube.com/watch?v=n_8HsODpV0A",
        embedId: "n_8HsODpV0A",
        topic: "Penjelasan subtes Pemahaman Bacaan dan Menulis"
      }
    ],
    links: [
      {
        label: "Latihan soal kalimat efektif PBM SNBT + pembahasan (belajarcarabelajar.com)",
        url: "https://belajarcarabelajar.com/blog/contoh-soal-kalimat-efektif-pbm-snbt"
      },
      {
        label: "Contoh soal PBM UTBK + pembahasan (passit.id)",
        url: "https://passit.id/blog/contoh-soal-pemahaman-bacaan-menulis-utbk-pembahasan"
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt"
      }
    ]
  }
];
for (const page of BELAJAR_PAGES) {
  const extra = EXTRA_VIDEOS[page.id];
  if (extra)
    page.videos = [...page.videos, ...extra];
  page.sections = [
    ...SECTIONS[page.id] ?? [],
    ...CPNS_EXTRA_SECTIONS[page.id] ?? []
  ];
  page.syncNote = SYNC_NOTES[page.id] ?? "";
  const extraTopics = CPNS_EXTRA_TOPICS[page.id];
  if (extraTopics)
    page.topics = [...page.topics, ...extraTopics];
  const extraTips = CPNS_EXTRA_TIPS[page.id];
  if (extraTips)
    page.tips = [...page.tips, ...extraTips];
  const extraIntro = CPNS_EXTRA_INTRO[page.id];
  if (extraIntro)
    page.intro = `${page.intro} ${extraIntro}`;
}
for (const page of EXTRA_PAGES) {
  page.sections = SECTIONS[page.id] ?? [];
  page.syncNote = SYNC_NOTES[page.id] ?? "";
  const idx = BELAJAR_PAGES.findIndex((p) => p.id === "sumber-resmi");
  if (idx >= 0)
    BELAJAR_PAGES.splice(idx, 0, page);
  else
    BELAJAR_PAGES.push(page);
}
{
  const tkpIdx = BELAJAR_PAGES.findIndex((p) => p.id === "tkp");
  if (tkpIdx >= 0)
    BELAJAR_PAGES.splice(tkpIdx + 1, 0, STRATEGI_PAGE);
  else
    BELAJAR_PAGES.push(STRATEGI_PAGE);
}

// src/materi-pdf.ts
var MATERI_PDF_FILENAME = "Materi-Lengkap-Tryout-Lulus.pdf";
var MATERI_PDF_BASE64 = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0Yx" + "IDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFu" + "c2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNl" + "Rm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAv" + "VHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgMzcgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4" + "NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9J" + "bWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2Jq" + "CjUgMCBvYmoKPDwKL0NvbnRlbnRzIDM4IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2" + "IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdl" + "SSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago2IDAgb2JqCjw8Ci9Db250ZW50" + "cyAzOSAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAov" + "Rm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1Ry" + "YW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNyAwIG9iago8PAovQ29udGVudHMgNDAgMCBSIC9NZWRpYUJveCBb" + "IDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQg" + "WyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUg" + "L1BhZ2UKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0NvbnRlbnRzIDQxIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4" + "OTggXSAvUGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VC" + "IC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago5IDAg" + "b2JqCjw8Ci9Db250ZW50cyA0MiAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIg" + "L1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+" + "PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0NvbnRlbnRzIDQz" + "IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250" + "IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMg" + "PDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iagoxMSAwIG9iago8PAovQ29udGVudHMgNDQgMCBSIC9NZWRpYUJveCBbIDAg" + "MCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAv" + "UERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1Bh" + "Z2UKPj4KZW5kb2JqCjEyIDAgb2JqCjw8Ci9Db250ZW50cyA0NSAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4" + "IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAv" + "SW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMTMgMCBv" + "YmoKPDwKL0NvbnRlbnRzIDQ2IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2IDAgUiAv" + "UmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+" + "IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iagoxNCAwIG9iago8PAovQ29udGVudHMgNDcg" + "MCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQg" + "MSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8" + "PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjE1IDAgb2JqCjw8Ci9Db250ZW50cyA0OCAwIFIgL01lZGlhQm94IFsgMCAw" + "IDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9Q" + "REYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFn" + "ZQo+PgplbmRvYmoKMTYgMCBvYmoKPDwKL0NvbnRlbnRzIDQ5IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTgg" + "XSAvUGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9J" + "bWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iagoxNyAwIG9i" + "ago8PAovQ29udGVudHMgNTAgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9S" + "ZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4g" + "L1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjE4IDAgb2JqCjw8Ci9Db250ZW50cyA1MSAw" + "IFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAx" + "IDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8" + "Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMTkgMCBvYmoKPDwKL0NvbnRlbnRzIDUyIDAgUiAvTWVkaWFCb3ggWyAwIDAg" + "NTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BE" + "RiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdl" + "Cj4+CmVuZG9iagoyMCAwIG9iago8PAovQ29udGVudHMgNTMgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBd" + "IC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0lt" + "YWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjIxIDAgb2Jq" + "Cjw8Ci9Db250ZW50cyA1NCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jl" + "c291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAv" + "Um90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMjIgMCBvYmoKPDwKL0NvbnRlbnRzIDU1IDAg" + "UiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEg" + "MCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwK" + "Cj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iagoyMyAwIG9iago8PAovQ29udGVudHMgNTYgMCBSIC9NZWRpYUJveCBbIDAgMCA1" + "OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERG" + "IC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UK" + "Pj4KZW5kb2JqCjI0IDAgb2JqCjw8Ci9Db250ZW50cyA1NyAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0g" + "L1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1h" + "Z2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMjUgMCBvYmoK" + "PDwKL0NvbnRlbnRzIDU4IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2IDAgUiAvUmVz" + "b3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9S" + "b3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iagoyNiAwIG9iago8PAovQ29udGVudHMgNTkgMCBS" + "IC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAw" + "IFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoK" + "Pj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjI3IDAgb2JqCjw8Ci9Db250ZW50cyA2MCAwIFIgL01lZGlhQm94IFsgMCAwIDU5" + "NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYg" + "L1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+" + "PgplbmRvYmoKMjggMCBvYmoKPDwKL0NvbnRlbnRzIDYxIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAv" + "UGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFn" + "ZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iagoyOSAwIG9iago8" + "PAovQ29udGVudHMgNjIgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMzYgMCBSIC9SZXNv" + "dXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1Jv" + "dGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjMwIDAgb2JqCjw8Ci9Db250ZW50cyA2MyAwIFIg" + "L01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAg" + "UiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+" + "PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMzEgMCBvYmoKPDwKL0NvbnRlbnRzIDY0IDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1" + "LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDM2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAv" + "VGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+" + "CmVuZG9iagozMiAwIG9iago8PAovQ29udGVudHMgNjUgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9Q" + "YXJlbnQgMzYgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdl" + "QyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjMzIDAgb2JqCjw8" + "Ci9Db250ZW50cyA2NiAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAzNiAwIFIgL1Jlc291" + "cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90" + "YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKMzQgMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25l" + "IC9QYWdlcyAzNiAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjM1IDAgb2JqCjw8Ci9BdXRob3IgKFRyeW91dCBMdWx1cykg" + "L0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTIwODEyMzMwNSswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3Jk" + "cyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTIwODEyMzMwNSswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0g" + "XChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoTWF0ZXJpIExlbmdrYXAgVHJ5b3V0" + "IEx1bHVzIC0gUGVyc2lhcGFuIENQTlMgJiBTTkJUIDIwMjYpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKMzYgMCBvYmoKPDwK" + "L0NvdW50IDMwIC9LaWRzIFsgNCAwIFIgNSAwIFIgNiAwIFIgNyAwIFIgOCAwIFIgOSAwIFIgMTAgMCBSIDExIDAgUiAxMiAwIFIg" + "MTMgMCBSIAogIDE0IDAgUiAxNSAwIFIgMTYgMCBSIDE3IDAgUiAxOCAwIFIgMTkgMCBSIDIwIDAgUiAyMSAwIFIgMjIgMCBSIDIz" + "IDAgUiAKICAyNCAwIFIgMjUgMCBSIDI2IDAgUiAyNyAwIFIgMjggMCBSIDI5IDAgUiAzMCAwIFIgMzEgMCBSIDMyIDAgUiAzMyAw" + "IFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjM3IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNv" + "ZGUgXSAvTGVuZ3RoIDk1Nwo+PgpzdHJlYW0KR2F0bTg5NWlOTCZBSWBkayNASi9DcU9dYCNVLTwiI1VOamdRI2JPXFA4SWYhZk47" + "I01JOnJLW2csUVdCI1wyb0pTYVNGL184LVg2WUUoRVJhRzZoYidJWCc1IiZvZzRyWTA4SmhGbTtJXlUxLzAqY1wlIjFhbEU8LStV" + "dCUqPGo7cSRYUy50ZEI7Q0EjXW1NcihfQXRyamdeQzhvcnAvZllwZipPYDUtc2MoJ2RuViJhKFswZzY7PGc/VU9qOmtoZHE/X1hx" + "STZAa3NRXUpBMjlmLnBTWkkrbkU1VEAkTFtNQCNQXm9bKHVVWW1wQFJlVlE4cnJIJV48QG8pVUNxY1k5a1tkV00jUTBDTTAkOUct" + "IWE3ajg1Qm9NXG8mS0Y2c2cvZUlIXiUmam8kOzVsWmckMm8uMmplOkBzIktwcG8tJSg6KiUoQmpaO15XUFsydCxsT1BzXjQ6VTcy" + "OidlLmVTTFpwSSdXWjdfZFRwdW5gLVp0Rz89OHEsaGdtNilkcT5EQlgsN0dscVRKNFosYFFQIU9IJGg/N3M1U2JcQk9pYF9pQ15y" + "YWNydUE8dUppSDwwazEpUiZpJVtxOWtxaEQiZnRmXj9UITM1V2AiMiJgL2ZNTURUPlAzJzJHLlpLIU5pdE5kT1s8L1gtQ2xvIm5y" + "RWNZL0Bvbk1aaFhEVSRZZ3AuK2pyaWFoWjZaZGMoOFVAVFZXZCdpdW9bKTVjallFSjtHaE9Aal9TLyRzKyNYTE1RJVQ4VW1eP3JN" + "J3BQcSU+QFU3NU80OSZSWFRBNlUkTVw6ajRUb1UoWkZpWFo7Qzc2SEU9RlY8VzYvVTJQKiFgWCtfKkVNcDdebi9RPzQmWEVJN1g6" + "KjUxNUg7P01uTzRnaiNFLCpPa0dIWEAsPVJYMStGXlo1cWw+K2ZESHJdOWJcUWMiJiRPVUpXODUlXi9hZHFtRUZpcilwXWAxZ08q" + "YGdHO1lNU2dIQFElWWRXSUNEMFZsYy0qQGxkbVh0ZzZVSixyPiZUMjE8cGhPQjRuWCghRE9qc0lkWG9nYHFFZj5JLzxFWz4yMiVE" + "bmZpPFcsLzRnTE9mQjhbQUc7P0JJIzxtM0EmV0ZGYkdnOy11Z2BoYmxuKE50JEEqQFElOmpcOzcnUj5IUkoxbEpAZzcwMlNcVVUr" + "NixyYiwzcEhASjVAWSNybENuLz5CSmskWGkiX1MqcEpvN3VqI2oiW2MrbnRMTGEtWlpjMSpcTSlFImYnMytBLWI9XFVnKk0sVDpr" + "b2BCPWJGUn4+ZW5kc3RyZWFtCmVuZG9iagozOCAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2Rl" + "IF0gL0xlbmd0aCAxNzQwCj4+CnN0cmVhbQpHYiE8UDk2OGlHJjpqNksnbW80KikkZSExIS5pb1ZWZUtHaSkoMVQ6OS5sO3BiSE9C" + "LGpeVSc2bCZZOTdlQzBYbTpXZGh0UyFIX1xgJUY3PyRRb1AvXkZYY2hWI1wxUF1gI1dyRT5bTzdNYiF1Zy8sNDczbyUyIlNOcVBD" + "Pzs5UzhuOD5WUk8rcS8qPiJxaj9aUG02ZjlJdDArdFFcJm5NR21wLTY2QTw2XjtgTUohQVdmLWI5IVpSZy9tdCZyVDMhPUQ8Tzhc" + "KnBgI2s3KFBvS1BAb182JDJDIi0tclgrQ0AwUlc4IURbRDVhLTwudW89MjtmImByWik+SzkrWko7bSpSIy0mMEFnNkBEU0huMz9q" + "JU9eSmNLcnA5ai9wP2EtW2tUJChaKHMrWTIrPHM/IkwxOGBjQWhbPk4rWWw8WEtKMjsjLkVMUDo6aS9IT19ER2FnXiMvNSRWRFxP" + "alY6Uig/XXIjQ0IpRyE7TWlaKVM6RFxGJTk/JUhyNy1zZjwkTjIkLlRFWElCNmdDRzlrbnA1PEBbNXJfU21uOS5mQWA3Zy5tWmY6" + "SmhpXlhNbTkzLGQmSzZESWYrdFkoL1JoaklaVj5zaSwlRFU9XVtpIXAlUmVTLW4/Q2diI2RmJjpyS2E2b3JMITo+RDZ1RiZoK2Em" + "bG0vcmZaYy8tOWpicTMwSldMWzJ0OSsvTVlDPW1sSSw7JSQrWyY/NlZNRT0yKzxGQHNPRUc1KzBuPEtjNkdxWFJOKzZJaWA5LFI8" + "WURkO3JIMDEjQCdAYShNOGYiPzFOUDshRD9iMkJjIkM4IlBMTFRVVD5mKHQzckBtYVFnPEAyTCEudHMlYEg7NSU9UVtYcDJRa10j" + "blVMSmQicW9Rb2tQNil1ajsvWGw/XD9Ra1FWcyxEN29iIlk+JjtQQ1JdKWQvRVEsdFNGLFsnKFdnbm4odE4kJFpfYVxPRSJNPTBw" + "akQ4SHI/bSwpWDtvZUZyakk9Tmg/MmhkYVZOVTZGUlRdN05VajEjQGtiMEMsTmBuTHVFXXBiPWw2SW9UNUcxYytGKXM7R2tSZUEn" + "OkA8JE1ZbT1kQkhgO1knInJAbGMyZD9Ha1VuI1okT29dR2w1WC5wKSllXVVfM19iLWBCNTNvYmVRbzAzUjhCPlkyUFpYYVZBOllp" + "IS5yRlA9NGklJVEhLDhjIUA4XlFnZlAsay9OMmZVMiFqM010NCdPXS5mYHQzYFFwL09dL0FeK11OJC1Ub0VvZ3FUQSkvS1BCRmkv" + "KiJPa0ZoTUsyTV9VKkBJYz8rYkUsL2B0dDRYdF9qaWNuQCUrUyUsSGpOZFE5MU9kVGxgMDNoPVkjXjZGcEI1TjV1NCRpPE80QTQp" + "U2RdTSRoPmpidU5oUXIqISNrKG1gaTJuP1pHYCxQSWhVcW50M20iQ2kubTE1cjFObUMoJ0ozSyU3UVwjRnAiMGM4Zkg3J2FZJihb" + "Z3EuPDI7V11VXS5AMD5mKjEvQmIwKWlrSFVkSmpgOSsnPD1XKV5NS1RbbjkuXiVcSnEvRl9GVSRcb0JNIlE4Vj9JcDxjQzpAdS1q" + "a2tnR142YF9iMjM3ci9TLU8jWlFqRHNtRUJYbGwtLU5GPkxqNT03SSonT1FidThTc05IKFlbb0AmMUBHJUUtSElhUnRtWVJES28y" + "bls8TW9ZQ1dsKFZLaktxZ1lSWXFsMUFjMDREY3BJQ2NsciR1aHRSJEMhW2oiJFtDWWFEJnFeazpySDo9bTI0MzlUY0VQIkUmN0xX" + "aUU8VTpNLFohQHRvdWY6bzI1b1Yjb2pRPG9aRFVJWUM0PUVKXTBFcU8zUERaLFRZYkJPODhyRjI5Yi1UbmxdcGtNPUpAIVRcKGhd" + "WVIraU02YypNSGkhK1okWSFSYzsrZmp0WXBeW19BWURcSnVQRmRsbHRtQkNiZW1sJFkjUlVlJVNpNGUnMCNdXGw1SEZOa0VPJjRJ" + "SFtgY1A6WC0mcCwoNF8lPT90P1RYaD1ZbF0tOTg1WUFkJXRfcTNyZ15TQUFeI1koV0ZgX0E0UEIhZ0RFIlA7Q11GSzFBJCZMKEI/" + "OTloLF0uL0xrJVpxIjckWTpfXnJsTEZaRSxmdT1MW0JuYT9MPDJTNGc7c2kzaUUjQDRyMj1kS0hSPDxzOmBvMj1ONHRxL1YycWc7" + "MygkT2JjQytcZypSRE5GKVFgL0RBRSxlJywiOjU4NidVYytNK0ZDIVgmLF5jOjYlYyUoVU9zdW01bmcpIjg4Yzs2VWM/IlkkP2hr" + "VS8vP00vQ1NOSCluXl9pb0YuJHEiRDcrJiM7Z1RAT3F1YzheYGlmfj5lbmRzdHJlYW0KZW5kb2JqCjM5IDAgb2JqCjw8Ci9GaWx0" + "ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDI2NjQKPj4Kc3RyZWFtCkdhdWBVPkFyOSsmcTgwMVIm" + "PllNRSMiS0pGXC80anA5YFJzKWdFOzxJRTtqOy5sSnRQbnJdalQialcvbjFTY1NUTTpLMWdZWEssWCZoMixxUnI8MFkhdU0hKXE3" + "T2xOLT9IXEVhKy8vc2haTkhqKzZGWyg1UCdnNT84Tmw9JUUpI2dnaWtqbTciR1QnKE5Vb2lFLXNsbDcxQTo4KmFtN1hfSy1uNW5J" + "UW1HMzNGKFhXWXBhWjhZKShRNHNwKFRQcmtBImhodFtVYSpMcmshPDMvSmsoWSpsXjhcTWZPTF9cSk1cZSkpXyMtdWtJMz88OSww" + "KEZsRzpfW3NtLnBxY0o9Qz5FYV4jci00UjlwOiUiLVBgcCkza0huJlk2aiYiaGBkaTgsTS1ua1NAJSVcNl9rI1ZsclRGKnJeT2cz" + "WyY2QnAhQ2chUjViMyIzdUlMNDpFNWhNU1dkNE1cbjg4cj9ccC5QPCFqbUhNckllXCNAOG0lN0stISFVIiw+Ki1VLCFGOVJIWzdl" + "JWc/J0YvT0ojXV5eaSMrK2Q8WV5sQiovbm0yMy0yQ0hBJlMlNTlfJkhOTHBsbztFUG1TRk5JKXNqIzRzcjJwVT9HRHVMOi5WJUUq" + "LEI6VGs5NmNuUGw5TitOYzdRZ11mQXNDM2BQY28uV1gmKydOIUw+Xy0tKDdWaGRiUGEtajQ3Kj86MSckJTonWUAzVDFqW1BRPzw2" + "KmUpKk0kYGRtMGEuXzwlQG8jcFxUIydTQVJJRFpBaUMiRyw8VmoubkVbOj9JQihDOFgxX2lOPkFoJFlNYSRoKChAQyY6ZSRLWSJd" + "KD0mcmdeWzlyXUdidF9MV2d0b0ZeNkA5SDBiVHE2QTloNkQ7VS9yQSghPTQtJGFCaE5vdWoqZjteaTFxOilmSUA8LTdQQSNacVpC" + "LEhhUkZQMlpXZkVjUGpAVS8tLlBocCVPK1xdLi5dKWVzI2cncTMiYTxEPE1gIklmZ2Q1U0RmISVPVkUra1NLJGI8LmJTMjFFX0tb" + "MWYwKyEzdCxSPl0pI2hkc01nLnAkc0s6UWAsIVcuVFFNV0gwMHE/KDxjJ1sjdG8xcFQiYXU+OERyX21LYTw7Ti4zXkdPIWFFbV9M" + "NTluIjxwYWtCcjV0YjdQSTIjZEAtT2MsQFY+U0BzRio3WSxzajFaNkQqP1dnKFswTjJgayhUcCNoYCJRPztjclNAdWJmQ0MhTUFv" + "MnNOT1tMMmYjI28zY01AKGk0bFpQM0JnTDg9UkZmbzxLJ1cqVSRqZ04waUhyXF0mOCIsWV0kclZBNyc0LkNINUIyJVxQJUJFL04/" + "SlIqUDNuRyIzVCgmIjJoOktHZjYlR2xsImdiSUMjI2t0WClaVDhFI2IpKlFEOzwkV1JWcFRYSjsiQVEpWUkqXEgzMV5hPHUqcCMy" + "RDhiOF1TbiU/KkBJS24sYVZFOU1aRCI5I3EnSVMsdEUtTWFTV2RJNWxaTUBfPzYvZmgzaElicTpSWEJsXVF1MllZJlEocENKJD0s" + "QTlQLzhBWUE+KzQ+PzAkPnUoRnRJcFw/MzAvV2NHdGxSNjp1NCFDdVIvaDdNQDUxblphcU1ITm4pMio8LTVlaFVmPS5SO1ppLidJ" + "Sz5TOkhWNEpqZUpWdDQnS2RSTkJhakdIJWx0clU9MVQ+KiUmLUpUSmRTNSJWVCxha1M+dWdWSnBpYkEqdT0zOzgtR2FhO25UKm5v" + "MkhyMVRcaExqaDNlZScnJ0M2VSsqYGk8S1JNX01XX11KSjdSJTpgZ3I5RS9WWHFoVWRrWmIyRWVJJ19XOmFaPWlUNmwsZzAnQmFS" + "YTczZEI3NVxoTiE5ZktxcDRVJUxNKTRhVSJkUnJcVmZfIXJKXjowODgvO1BsRUsmZ1I2Kyhdc1gmYCtlOXBZRkAiTEhkc0A6VEVm" + "NSUraGY4Iio+JScrbkNPWStIZjVZKmoqL2goQFlfJHNAPHNtSyhEMWBgbUhOaWtTJV0qQHA7O0wqKE87R3BfVEZnRms3c3VyPkgm" + "VVRPYVBKMnMsWGlxTyRWVmotYW1uT3VVYy8jU0M1Qj1hbEc5PU5hcVE/UWoqLGpjPE1ibGZoUm9HdEE6IVhxQjktbnJkXXNkRClN" + "UCNiazVCOWtmbCYvJEtLUyNua09FZ1ViMzpZPDdsUUE9Liw7YTZjYztJZm1mMTNfbCMvZUFcWW5SdCsoUklLKHImJVE8NDNIVlQj" + "MD9hSE8pLlknKzUzPE4tMC0+J0MzNDYiRF9YYzxGXHRhRy1OVz9uN0hALUJsdUVHMDcuR1FMYDlyTkw5RVA1SkVfY1skLGYmTWo2" + "KlYsRFZpLGhwNzdsZ2NYNlZoI3RoPSs+NGpcLSNIa3RLOTE9ZDk1OChoYjR0LzlsYE83NVM0XVNpJW5pUkZlRCYsOWE7cVRRIkJp" + "MCU6ZiRja2JPbygnQSttPENRWiphPllXSnNvISUlVWIxN11TU2RVRkBOIlhCRldxRkQyVSpIYllzPHFEQGN1VCtiZmpAOC07ZENS" + "SHVHWnA9UFoyTTI9KlFrRTVTWi0ncmlJJGthTUpUWT8iRnAwNGNKT0VGSmdRTGhoWHRmJT4uKzpgXlAnJ0srNUYyUlFgOVJaQGpq" + "SVBSPVAsOi9qaklQYlU0LGJEPlQtO2dZQi5nREw+cFgnZW8+RF1vbVROSEUuc2kqYlkjOiliUGhVWFE7PCxeai5GL2NfMVpmVyMr" + "bCpgYGUrMzRabT9EJktCNCs3JG4/RThbQXI+Xz07MllqUlExckguR3M9dFFNSmtecjhYOy8yW3AySF5IXm8wOmEtRVJYYVZsMyx0" + "c2htayhYTDxoWU06QyU0MURCM1JxTj9DQ2AwcSNsWWVDMl0jNCtQNj5oSzpbZjIpNzFvOUlCQVNkR2pySzpxKjN1XltWYjs9Xk9y" + "R3RfIzJIIS5tX1Foby42UyY5ailJJnNdI0NuYzMjS0s0cjtjTyojNlQ0WSsyQ3E5P2lbQ3MhIyhxTS51QSFvM1w9SVgvXGZPKXJo" + "OkBwNjxIayxHXklodEhUXFQnViIrLmY1UTRHYz9jdEhSR1VOWCFyOTROKmZNNls9WkspT0BZZ2ViSExGayh1YEY8JytvJmoibydY" + "VU41VXQhZzRlMV08UEJoPSoyR3VgM3FMSE50XDZpbzltUzhsUWE2R0lfV0s6XEsuYyFLXl5OSSs6TEZdRExFcCdkU00zN1NtX0Fc" + "Q2JpUVYoOj9DYmFqNkRVYkNAXjwnP1cxQXBoX2dHZiIvYTZkZThpYC1xY3BGQDs4RiNmR3JxWGZAWjIqUzlRRTZkLEZvQF5tNVJv" + "Vic4a2BzK2pRPzxAOEYhPXU9XElvb3NRdGRtKlhmKCFSYFdvT2hUcEYtPk9YZGYoW2gnQyVvVGwvTjwoNzczWys8OidjMmtoQnJa" + "czc5T1BgKzg0ZGUrZC8iZU1XTm9IdVMuaGF0PV4nQV5HTkxPK200OEZjWkwhMjk2NF8zRWsvVCM7aUdicEJpVSReVjVrQjMpUCxM" + "TXRTQy9wVHImIl9iPnJ1Rj4+JGl+PmVuZHN0cmVhbQplbmRvYmoKNDAgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2Rl" + "IC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjM5MAo+PgpzdHJlYW0KR2F1YFRnTVljZyduLGdYbSYqMCEnVWxwJGVZaEtoU0NVUHRY" + "MllMbE1kSnBoNl1GVkg8RjAmTWtmN283K1hMIUNlSVxbW19AUyNXX3FBaFZtKXRoTGFNc2krZjtGNWFqLSI7MCctblEkSU9GKVcq" + "XEcuUllLTkRiaFhqU2ZJTG9eTEopPjtGKzo7QVpndDMzZjg9JkZtW05BRzVuZEQxYWgwNiFCTy47OlVnVUN1WGBpSz48SVs8Yywu" + "SmY0azFtOiIpPFxKJT1kJEhZL0NTSDpqMjxLVz5WO0FZP0kkV0w/PFRRO0dESkFvWltRUT4mImQqQm5UbUxQNFFjOG4qcko7VGAx" + "Iio9dEAuOjw2TV9PWE4ydGRCJ2lCLVU4aVItOGxoSSgzSDJ1OD1qTidmLGhTVlJYRDReaVU7QWUrUVVIOG1UZ3ExXmBcRWREYTEh" + "MWJnTmxtTzJePTxcQnBfIydWRkFLYHBWIidraitkZytJYDRUYlAlIjM4NGZpTlpzTE4wUHEhJGNQZ19NPz5xJFVZSTM2XzxsLk4k" + "Lm4pQik6ZGYjImxrKlZsLVs+Y2JHOyIiXmhhR29vNDAuaT4oYzJVMzNOQWpfSXJyNWArbjNiJTBcYS8mRC9tNzVFa1RpWyIyXDEs" + "WnQzKicjYVBUR1ZyVF0/cERMSEJdQGBGUVNKZl8rSmJSMENTYXMlLyVKRCduQFE7OWpcZXIhWldcKFwuPUFiPl5Ja2w3YUljPz5D" + "LGBWKT1kT0JiW2BqVmY/aGE3QUw0XVEhZjRKbS0/YS5kXypRbmJCKXVLUFtaSnVPWzhZUD09VnNNMjRYYSghdCM2cj5uQFRWaF9j" + "ZmVdZFdtaWUqRmNmQV46LGJhSldDR0g7cU8kPyxtWlVVTkVkRDNDWzJeUmY0LF5paDQ1JXVuZTkuTCQiTiMuX2tdKm5pcT9iWDZF" + "Xz42J0lBNlZCRzlnVy5sYi9wP11uOmxxZFE1SnEvUitkQytRYjs/Tzcvc11XRERqZS8rYHVETjU6UXFLNjc0WSlZZShvL1VDZ3VN" + "ZlBAZmc8XXMmMC88WD8oJjJZIk41LGQkPzMqcyspVVA3Vlp0X0RyKFdQKFpKVzlTZiFOL0M3ZkxpS05uPVFnZi5yPVRCKDk2N2Jy" + "NGA7RykpVmMjSj0iP1VXSSQiLm9iMjAmMTJoL0hlOnIwIldUNE9JIT1iZ1RmRHU7aVg6YDEpXmBFV0JuOWQ8WE9NQE8yRUlIbyFj" + "OCFYdGFtSGFwcG9ycmFoMEFVJ1klbVZuX2hHK2RgZDVHUSNTODIvNGIwYWNHW3RYWFVJTDMiUlJbc0VgcFNNNz9jL1ArJHNpSWlP" + "PidvMVVpW2lcT11sV25XYk1sallCYHBLKT0uQEMoWDpPaDVNYyxqcWE3clc8UVwnb1BlUCEvaDRCNippV1dQT0VpLmxaPEEhL2Jn" + "Llwza24wYTUqZFFPbEpxcl5KY3MrLmFrKisnbUI5PUY1clhhJCs9MDIzJTFuRkw7JyFlbEdCPEF0MXNgSSktbEcoXGxtQUwyREg+" + "LFZXOEQ7OUEkZ1EnRCcuOHRZKl1xXXJgOWRhaC0vWGNrbW1MaTxEXUhhWDJwXmkyS11hMFhhK1NvWT4iOl1CV1E7ZV5ScS02dCsn" + "MkNPaUN1SkByXj1LU1lFcC1kWjlBN0NJci87TSJqQ1NPKT9LYmEsQ2dZYExUIT9LN3JYc2JlQFNkVmBsNTNeNE5OMWopLnVJXT4i" + "ZWNrWHM0aEE+PSw7UmkoZC0xPD1fPXMrVE9ZTmY2IVBtb0FWQ0xlO0stNVxPW0AsLjNvT2M4U0dbaHRSOmRlQmpTMGc5JDFKNjNg" + "R09VJipybjw/VTxjYllEMSIlYUZuLCJrJDMsVEsxWCZJXSlxRz1OSjtFNzxdT0JQKV9yODAyKG5IU1A8NWNtZ2dBQilKPUtxUF5h" + "ZXBFRWRZKWA/Qm88cEchOF5kcGg7Wy9IK2peJ2lYYjgiLC5cby1wRiJtNmYlUS8obiEiRSt1Im01XTFmP3Q5Zl8uPDY2RE4mNFJj" + "Oy5zP11rbiZmYExaR2wqc0NfL1ErdUJiNzhlNT1SPWc9ZyZiOz1NZFhGQFxdUEliNGlqKkRCbG5lRU5icjo/TisjI1RvSDFtTTxq" + "NV8jUCRSQ1pLMEFWJz9VJzxpcT9IcWdvKlMzLDlrPzprVFZwKD5GXTRxbidbc1ksPlxrYTZUSyxkPDJab08zMkY8UVJwS0QuSydF" + "LUI/Km1ySnE/L0VWL2MqdUVpKDI1USdELjo+TEtbMipIZUI4WEg6OW8yUSFgQicrbkRnU1hcRltsMXIpZ1E/T0VCX001I1RJTyQq" + "PGIoKGRMdWFpS2o7I2QpMmh1XiFgPG5zXCVaRWc0Y3FfMUYicWAlRkd0Yj1MIkNtKlBTcGcmVF1jYTo7KyNIQkAwQz8uRVppJUVs" + "OVdzbVNeZEQ6JnReIS8mXWlwXT0kXzs2ViknI284cTJsWE0oX04qW21iNE0za1xTOzgiZmJqRXAkLm8lT0spUUlULiQlS0FLRihO" + "KihVW1Y0ZGBQVj05QGdKVE5BRDdZI1pjJ1UsVmdBb29BaXFMSDQwUTo8RkBcUGQsL3FibTA4ZU1bSnVJQU9gKzxCTiVHXWtGNFQ9" + "U3QwayZSP2dvYHNUPm0wbG1Lb2koPmBWWDBeS1k+KFZcbCwzaj5bUGduXDhZc29qI2RIKD5AN04sNmg8TkJKI107amVhPmM2TWk3" + "MDchW0c9X0VKWHE+TkZkb1AhRmcwWDZgJU9wajMkO0JFNURKNWlWbDEvaEBPLDhSZDZbQE9tMTFDOj1wWz5cWShwIkspOGVjT3Fy" + "cCQ8PVE+RGxKWGZRK09eWiUwTjtsUTcsX105ZCxjZT5PLUdNWkpeN0hBVVJmKzlzdF0vJ1twMVtVNEc1bWZLLyIwazo5L2NuLVhq" + "KD4mUSQ6XV8qUSFyI2AxZS8+UTk2PD5XLzI9KCUwJTZCYT1UKT5dRUY9X2FBWSo7V2FGIWdAZT9rXmJfJGltK0Q2O2tCPktYQHIj" + "RTo7ZF5IVEJpVCFsIiQ5Tms6KUttcVdiSUJCJm1QLzh0Mi9iPi5vcEc3K1Q4Q1Q6YEldUFVsZjtZP1FgWWVPYXJYaSs4IWJxWGRq" + "VShaWltXMkpvXiUsWFJrOWdNR3EpOUU9ZEcrfj5lbmRzdHJlYW0KZW5kb2JqCjQxIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4" + "NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDI1OTUKPj4Kc3RyZWFtCkdhdUhMZ01ZYiwoNEZNMW0kQVUiIic2NFs9K1dX" + "M1ZwZkBDMk5xaVtvSGMvdFhrOiErOGswWzchVHJFVEQsUFFEVkVvbyU6KFlAUC4jSGBHW0oqayMrO11PRUhuSiRjJWw4UCs4V2BG" + "VEcjJzwkIWgrUDJKJ0xnZzQ7bVE0SG08ZC5AR0xDai4jRT1scjZ1Qmc5TVEvO0RPPT4uaVlUTmVIZyFPX1IhOj4zRFduVFpNSE5U" + "QEkkSiFnLi9LK2s8QSYnVTIlTl5FZD9oVDI+R0QtMUZfOEZPO0spRCxEUF9PQVZLdFY5JUYrbWdDRUcpPTcjQnJZWiUnRiUrI2hm" + "XG9RUm1bYGZtIls3MGk5QldKSTtMcDgzRFYwNzUtdTAqOyJEWTdwXT40amY8S2EoYW45VHBKU0lAM0QoKkAlJHNxNis/YTQzMiRZ" + "SWxaYmQ5JUxpIWhmUSErPkksVGxMI1wyXyg9aWFLTVYkIkAvSzFQSStRTDY7W0tdPlJvTENEaihtJS9hRCFPI1tpI15LLi4zbk4q" + "RSNVQ1pmbksjL1smczEidDhWRz03akEqWHU9YGN1Iz9YST4oUVszZEhGLzp0clRZJCZqSFNfS2ZpX25hWGovXWFwPS44OW1TUipi" + "KTs0Z0FNWEcvcm1wVWVZXik0NSd1O1VIK1AsL15fKkJSJzlrM1YpcHIqZGMjOCpmS1k6PzJpRUFJMSxxQFg9WTFDOEExK2VKZmYi" + "XiQpWlRqamgvbj82MkxUWixGL2crUChoPlBLWUxZbWJBTjM4Pi5NcktgNkhRVyJjNmRRaDtpdDZbaU1dc0RpTzZIOSNGYSQ9alVg" + "YFExYTkmZVM2UEZNSmZJR1FdOC8wVVgsK0g7UWEkayhtKT9nQio/cyE/YkI2Vix0a2g2R2QhPERaaU9YM2hSZWoubUxac0FOOWRG" + "JjxyciltYil0N11QMCNGMFBjXmBNW0FcKzI8PkI3QyVoLz4/RyI/U1UoSjZuXz9sMGJnOy1SXDhcbFVtPjRJYCpFIT9RKShNX1kz" + "YmhMVTA6I1hVSUVjbmdtKG8wYC1rbGM9KGxGTk0iYF5cZClTJjQ6TG47NC1eU0dSRTIvPWhIVmFlbVJnWjxjNkVXZigqLF9eVUdn" + "aE9zQjphJGdZJz82K1NsQDBkWUM1LVZoUCo3MTd1I0EtUiM3PCtlcVE+Qj9hZk1TQT8sZW9ITzA8QjNbaTNhYldPP2cucmZLRUE4" + "Q1RhczlkQEpVWz9qRypqPDNtVFhVNzY0WXA3U1wuS10iRmFONnRtUi1bSVwyYDBpYzlFL2I5NE08Vm0hJnFuK1NtNGFIIUhWQWki" + "UF89MlwmW0NIdCxIIVowZmdlRzVfPWlvVyZGIjk3MHBRQTFQUTFNMHI0I1M3PiIjbUdCR1VdNkMxLDNfRDAhNWJFOjlMRyVsaEo9" + "KmwocVBiUnMpbF46TSJnSlgmOUNaIT0mLnNicjBVZVw6bWp1ZUxGX2s5bEAxYUh0OjE2OVtWMTMtMTUnNmcyN2JAO0I+MScuP1A/" + "PDE1TEIwM3M7L1YwXV1dLzZLWCFFY1pbV1trLi4raV0iXFVrM19KbFlMT25HZEVWTE1BXldhaG8iNDtoSEhmZzclNWw7PV1TPkpR" + "OmxhbDRXUXF1JGdpMUE0bk9pZ0RJaUxHcEo5Z2wwUS1YVztAOSJDaCI5IjE+bWpYR2VaWCskaEJmPi1QNlhvNzc2XSo+T2tMLnEl" + "PydSN0c5OUo2M0Y1YiEpLUI5RCI8ISZOTzYraTgpPyVRMWFbU3BOam5LKE89Y25acDlmLm42NTBhMUEtR0JpVklKbWJkNytrLzZq" + "Ukkhal9NJGtpbnI/T3N1T0MoNFlQNzlTYUtsSic6QklOWidNTG9za3JGa2c9dUhoam1IPiFqSVtYQ3B1L10jYSIlOW5YL1o1SCNr" + "OFN0ZChJRT9jV2lmUTkqXVFRb1Q0JGk6Xz1DX0pPMHI3cFE0XFY1WGhmbUM+YGpcW2ksK1BQWHJURztGI2wrKmgzQTFkITxBIVJw" + "VSdzUl9KXzUsL09uMWlSaUleOTZ0TDQnWUtGdDNsNylWSGVxQVcxa0w0cE88NDxxVyIzRlJhIUVTXV9iOEpAPVlfJitLPFswLlJK" + "cCwrWVY8Z1ZtXTNlcls/ND1QKCM1SCoiNVdaST91ZVs6VTBnODtOJydAMjxDdSIlPDVaYHU1NUAjOnAocUtDSjwobS8uSjIqKWhM" + "US0tT0BbRTsoLVtLTmk5T2c4W1ItQWIuJSpXVG45VGRnV1owJjdhNGFJdFteNllgPkA8b2ZbRjQ0LjZobVxdc0U7Si0rSWFNbV1S" + "ayFYVygtZ0w2Oi1XZ2BuVUgyN0s3P0pZPi1cI2MhJ0g/YiorbShgLnBaOVwpRztrJTMnIkhRKyg5XlQ1VmNpLkN1Wk1BQ0QjTjdX" + "SXJEc1VKW2hbKFtuLjk0YmNmVyNWYFxgISY4R2lvKCJxRmVIPVRZWjVvUltybSVXKkJeUGlkXm01czVhZyRoOHRQMGIwKS08VmI3" + "Tl5YQTJMRDQrKik0N1s0PDVSdDkzK2pZX0QqVzNHKDk9I01ocT5HWVVeIzNJJUoqOS1cIyU5QDBJT08/ay5WbXMwX2ZRKFA/ZTNr" + "KjZOJ1BuIldsRmksJUk1UjtlRVItTEhfS2UlL1k3MSJvMXJyJDpIImEydC4nR080UUo0XWtUZ3RmZzMsJWMpMENqTkJOIl1mcj5m" + "biY2JCdLKU8vY01FPVomXjdtVlA2bG5sNk9CazdFITlTTTxZXmw/IUEoZVtNW1FdNU9qWmJHYlcjTDBqKWcpZHI2RFE8U21bMVNe" + "VkRSIVAxWWNXMj82ZUU5YTdQIzZdUWNFRUdnWjdJSD5NUFc+JkRDQi9ob0FxKmE+MzU2clFeRmdaJjdeLU4oci0sXFFsLllYL2Ar" + "Qz9qKj5pbiEvZShaZE9SXVdrKTNCYiFiWksmTyU1YlFFWFFEO2lUZVNWUDw2WmZwJl1RP3BaPVtDSDcwKSk2UCg/UjVnP1ZKIyw/" + "Q0dfQDlqNDEmZ2REJ0FMTyZAP2hWISNTQ1xfYlNgLWtPP2lhMnRkVzozTWc7VTdZK3NmKTIhO0RCbl01KGxgL3BSZlhXbWdXYi9I" + "JmJ1clZiJkIpbjUmUkk8KSp0SEduQUZAT0wscDZAIzVTIzhfSGNuOUNhaDBiZC0xcDdhY3A5TkhdaT9bOEtRPjs5TVs3OltwPl07" + "TkViY1FYZCEiMHNPL2lrOXB0ZE9PJjBKLDEuJVsiOzRlPEpzRjZeUkgqO0dSKjpHX2NuSmUnLiUiRy4uKG4vbVx0WlpzM0c/SVpb" + "V0wraio/RFlia1ErLSxYc1dJcGN0S1JxZXQ/NmU2IT9gQChUYUw2aFI1Tz0mcjkkLFJzIlQ6SiU0bVZsPGVpV2BeQGhQU01HMDhz" + "a20mPScubmlyYV5tW3N+PmVuZHN0cmVhbQplbmRvYmoKNDIgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0" + "ZURlY29kZSBdIC9MZW5ndGggMTc1Nwo+PgpzdHJlYW0KR2F1YFRCb2d0PSZIK2YtVTsjdU83JXIoYmNVYislM0tmSSlMNERpUmRS" + "WzRHMysvcyJuV0RMLW0+cC4+UyY8R01GK2hiUEtURWlSXiQ7VkRtVThCTk82K3RqI1osVSRvaWhXWktEUStGN1BvKT1jdWRVSlQ8" + "M0RqZVI5LCRlUDpkOD1HP2YiQ3NJLDlMby1TPltpcT9BJCNJI1wvcjY/LmddV1EjS0YvWiIlQUQ0NFc+R0hZcDdmWjYwIzxOYygw" + "TSIzL0JBSFNJZlwhMUpPZ1snWjtiL1JMYi5UKiRaS2I6Xi9XYDIhNnFfUmVQMzpWOyImTjNuMmgmaTMwSTNYUGlgVUpSPi1JaWcp" + "QGpWXU5eaDQpWURwWCtoLWREQlBYcWdTJkVtZyJYMyhKLDhycTo5ajdVTU5HIic9NCxqbGVFX2FfQURPUTVeMkApZD5gRTckN0hQ" + "c24kN1NwUFosQzRbcjIxJzFrXzInZClgdVckN19ESWg7KDpyOyxcQnJXRm9YbzF1alYzQlItVWNFQzBYZThdPS1ja09NXlZrKSte" + "KWtkZ3M+LkZuNztdZDtbKElvMjNWLUhJIWA5XzJWdHJhQEJvS10rNW8lT0QkOD43R2c8ZiJlYCZhY2k3bEYyUlAubl9SWU1kKlhs" + "PmZtPjlobjxDcEJqQWNtLWMtVlBPO2pZRWowYFkjXzhpPTQrV0lHRyswKks0R1FsZHJFQyY1ZkxhYmxvKGpXcSUuazcoTTdhRGo3" + "Kzx1SDc8Ki1eYUQ8VjE3SCMyTERgUUg3KThLOUVYbStAQDFmUTMpZylKI15uOGM2SjZGQW87VG9cV0RCcl9BOXFlbGI2OWp1Jmxj" + "JmZaSy8kaW9ZX2EwJjhhTVU7RjxfK2EmMm9YQS83MzFMKlZvUVphR1dETTtXXTpYJTZdUWtrPjA2TiVFZEosX0JsLFYxIWE4RjRE" + "aEZtXHJAXWUsQUtBYk50LFtNI2swJ0AyRV9kT1NVYFskQT9zWyhDKFNhUDVqOyhoV11OST8hbG1Wb1g7T2w4LF1rPUQkNDI5ZjRD" + "XWhOIio/Vk1GLSRvN3A5LyQhIyY4KlthWzZgOk9eR2deIW1EYFZPUCdtNm9pKThtQVlSUHRdaWQ4OkBbNSIvUnNSZUhTLTspP1U0" + "PnJtRGpRUTEkLmEtXl9oIj4wKy9NLztiXkczOlotSSE9TyZFRVU+TChrM25oazJoTix1MHBXTD4mQFE2cFpIczFDVVVJSW1fRU8n" + "K0InXUJQNXVoQl9lblI/MFMncTEtNjU2Lm8obEJCRylcWTIvJ0ZINUAjX2pKKEY+VihUQC45UXU1VyM0NV5fai9sVkEuJVJNXF9K" + "RitqNGt1cichZ1YsN3AidWY8YmJAMGs8NGtHJU0lJmNRLissPEJvKXBAI1M+W0ddYiR0OlEpQGRfNW1DK2UvMj5yZEkzWEpHNCla" + "KyMvKEZccjIhYCNyTWBFOF80PUomUU4pXy9vaVkrSmMia1xuY3EiQUQlN0cjQmRJN3U8ZD0lLzxcKy1ePWRSUGgxYHFUb09fVE5k" + "USIha2kiLC9jWmtPMTEuPC5oYjg1RzlXTjpDSk9aL0UtLmFJIS5wKHIhQzxscCV1VXRWU0FfSkxRKzpVVkUiYlhYYzZqbHJgKSE/" + "VzRFPTUmU2w9L3M4L19oMVIuSDBHN1VeKV8zdFpqVTwsOUQ7NChAUXNUdERoL0ItWUltLUdFcGsmMmJBP1I9XU9YTT0kbVVfYSJe" + "RCgqNnBecCMzLzQpSGFcNE0yWGhgNkxQJm8ibUcocCtfNDdBXytiQ1JLYGRvS0w5SVBQYiI+clphXD4kWWNrOk8jLlRFSkIzOig5" + "UXJCclhYckAtYEZiRXJdYlxfLT1ZSygzNG5iJkJHJXRtUUtgKVprRHFrLG5vKUhfT1tzS15qYUoiYl9nWSZrWnQ1KyJSQWBycV8w" + "TWR1aGlpK0RaN3U4KXBQN0tBSnBaQS9vJ1xXMUpIUFIxLUhaNUlTI3NFdS4+bUdkbFxDU1pNOE5bcGhYLGcnKHFUM1tmUFkxIWRp" + "bmlPOi9MdFRHYDxNXDk3NVtAVjxZZ15bL0pObW9aXyc6bCliMlBWVyZJYm10U0M0I0ckY0InQUp1U1JhV0FIJCQxPm5SKllUSXBi" + "VlNYcEBbcChkYGVOXVAtLlxMRC4uL2BcQ1tZNnA0R0FDNWNgQEwyYG85ZU1eOENNOjpIOFhbWSg/VGcxa2tUP1FpUENWOTc2L2Bh" + "LGdwOXU0RlJTIWViVXFjWjQzKD5RSm1SL15CLGx1PmhJbChcUFwmITxpVEk3UU9SRmNZPmcmTktYdV5vJDpMfj5lbmRzdHJlYW0K" + "ZW5kb2JqCjQzIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIzMzQKPj4K" + "c3RyZWFtCkdhdUhMZ04pJS4mcTBMVW9bPVNoWCYmcmZvVUREPmx0MmJaSC5MLCVrbG01YCQwSEFVUjhnM0tqNiY2YWQ/Si5FPV4p" + "Yy9YIjRrYGRBSXI+Vm40K25fNFQqU1tmdDEoTU8jPWUkKCJbJyxeZUBFZUwxMz1GbitASUA0KCxuYCIlUUJnQyhrWG9aNl89PHMw" + "LGdeKW9AJDZIdSlkJkIhcGVCPyo9KTdNSXE4bTxBcVwvXWRjZ0clbWA4O2QvVEY9anNESDxxUkpdbExWXzlxTGJgcSIxRkhVQSlH" + "RDNaRiZxcFx0bWskWG8/Vk8tTmEzIltbZVEzOidKO0ZxZzsxaFVcaUE+a3JOXUFxOjg7LydgLFY3cF09N2ROST1VdG9eQDk5NWUh" + "cDVqVi1jKU08bEwsQGsmbnJMJF04KCk5NmQvKyJedC1nMVpONiVgWG46RkpIcCNpZTBGJk1jXjVvbXBAaTpLZStbQWk7Km5LKmoo" + "X0omYENiPT5vK2xBQyJuSV0vKGxOaGA/NV48VGJCWEhcTzUnVGI3PzMzOlpJPExRJChAODUoOTM1TWlDZVA5LTs+MGMtcSlFW1Mi" + "dTdVK105Z11TSXFvaVgpMWlUcVRlNS4qL2VgYTYwazJZOVgxOFhIPkteN15kaVJLRiopcDxYLFEwRnNFcU5RNTxBJWFXKDt1TGhi" + "Vk9XbmMoO09oMjxfQ0lVc145MT1RWT4jZXQsTF1UQkg4UEBgNVliMmJ0NFkzcT5YbWlIJkNRNV0qJitWO2ghZE5UdF8jXGJjOytJ" + "SCcicnU5ZUUqXHRkU3VqT3FBNVcoXFZyLHM4X25gP1NqamRcRjdDby0xLCcyRkY8Z0M5XGxkV2goLF9mOXJnQGFRWmIuYENlQkQ/" + "LygyQCVlKmphS00tWnEzPjFLQS8lUyJOK29FTGtNJ3VaYT1gWG1CTHBAcTQ2ZkhoSHVhYk1ldFB0LCdLPyc7I0BzXWZKJj5AXWR1" + "KEkwaiZzS0huVCI4MyVdRGtjXSxVMVYrbkZJXE5Oc01Ob05aVHFXS0s9UE1FRScuOC4tYS9OWypBaUs3LTldI3MtLSUibUsvYWxs" + "OUFXUFM5Vlswai1dL1tNJHVGLilkQF41cW1BYVYzPy4vJV0sJ0JbPzA4YDk4SSFLSEUwRiRuQC1FKExDVyJgbFhnbUtrRU1JcWtH" + "ITs8ZFVjZlgnNTBLX2BxbmFbU1o8OTFJLWNXal44KFg/cVNVJzdZJGpAIUdgOGI5IUUiKjFDWUptRzRgcldCV2xnImBIP2pbRkIr" + "ZjNIZTNuVkEybi81cXBfVTlia1QsYkU1KmM0WWdUVlRGNF5mXmNKZUJBK21iUygoS2ZHNilSMFVIbD5yT1shMmFNMDlvRTxqKics" + "bkRTJjpMJUpDOjs2XE9TQDZeRF1JVWBtRyRSR2gpKU5zNDpLUlpcZSMiYldaNG0sLWp0USZ1cCEpQ1ZKZWxCXEYuJltBRXFXTTlL" + "TSo2aHBtcFFxJTpAbzgnYHQrP15cSFEhXzhKWFIhOjhWYko7KCkwRlFqRS8zVShFT1UvJCEvKkxuWnI8QkcmMHV1TTlKUFIoXU49" + "W0BSNm9rYkBEUSNUXywwMUcxMWlHL0dYWT9XYV0/NUc6bT9HT3FaOmxLK01AMzM0Q2NhW1lvTFtHYUppdEBQWy51cCQiX2FQUnFG" + "blNBKGcycic6MyEpSzlqOWdXPVhzczh1bk03Jz1DYE9OUT1vbj0zcEouYGdDPHNtLTlHMEZRMUEkP0tzX3BVRTYhLTMiIXQ+cGo1" + "Y2RhSCpcaCIqKmdWYVNbPz9qYjJbMStLRE04PE5xZzZyJUo1V24halhQXnAlWTg9bzo4Xl0nR3EqcUxtMTtCdVcuSGJnTSNbLk10" + "QyhDW14wTkU0Sz1fYzs7Ozo7YG1ma3MpUlBUP04qdSNIITtGRjUjXStTJDtGSV1zJSZNNVRTSS5lZ18lK21iVEg3aj9IQ0UyWS5i" + "bSUkZThpaDNRSVclaShUN3FVdWVYIyFBQ0E4RzZVYjA5TW1tZzRPKlhXJjtpOHRqYldGJ2cxLidAZiUqckNdVChbKlA5M3RJXVU/" + "YF0mVj89X1JtQExkKWs7RypjISZIXTRIXnIjLVZHRCNbTXNzXWo2SWNYSUtXY0tqaD80RGhnckdQXjBjOi5tTSNBQUpFZUk1PDRl" + "ZXRULGxPVmE0WSsqMW9rRnJFVkhNWmpRYFA5N0B0MiEtZFtJU11HNSdjNS9JMmtoZitANFYpdSVSN2ZhYV9LQjFCM2JzTDVHL1Rt" + "UDkjJi5kNDEzQ2MhclBKKUM1IXJtX0lRTURCRCd0P3E2L1JaUj9xSkM1KC9vP01AbEFGQ3FKPUNDTStyM0xoKjQ2SV0pcWRDOW4t" + "L2ROQU9ZQGM8WSxDPkMjL1BLOTlFMnBAOCVpSlpCNDspdCZNbUs/X1s8Mi04P0huRHBaIllSZmRIRGFwU2lTZ3Q/LkNaQVlBRGE4" + "NCgrLzlHNHJHaEl1RGNKUmdfVFdJNUlyKlA5b3ROSWYxPVY+KkQqWUYiX1whPm0kalhgLDlYUjciY3JHQF9RTCglMjIqImBVcisz" + "QkFAXFElc1xnL2EhQmRYR0glSkU0dG4tcWVCLERdJ2FiZWBdTmtOUUVXbCMiVFlGWFtxX1gwQ24lPSwlVnErYHFKXStgMDlTMGpA" + "aW1SLEw1b3JHRC4kQW5scjJHXGckNCYiOUwmNi8iN1xcOkxDYVdOPCI3W0IyMlRSOj9OXXI2WGciQFNyWl1UKiooP0ZhVFR1am49" + "MiJMPyNEX3BTaV1zcUYqQUtHXmFAUSdTN0l1YlEsPi5gUHFcOkw+bmFDLStIbi5CRGhsZi9uVDJfTzY2cF5bVWYhOVtGXl4ncSsu" + "RUZaMkBzNTUzRFkyb1wmPzBsTkZLJ3ImbmEnWm50YCxqZUt0QDkmMWBQZThYZVlbOFFIMCUvWSUkXjIlOGdia19kU2Q4JCtOQC1W" + "Vms3Vy1cJVlddDo1RGFFQEhoNlNFRyFaXFFpMm5EJVpBUmBbJT9wVzFsJmRUczVbV1BgaDglQlI9QFdHT1Foc2tfMTFkaGR1MUAz" + "ISs/JmdROiI9KEpOLDZ+PmVuZHN0cmVhbQplbmRvYmoKNDQgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0" + "ZURlY29kZSBdIC9MZW5ndGggMjI4Ngo+PgpzdHJlYW0KR2F1SExhYD8tKiZBQEJbcU5SXXApVCNrZTxCZiZVU0FdU1VFbD9hWCky" + "XisuYCdPWiRXRG8uRGNnKUkhTV11JlxfZF1TbiEudS8yXkt0N0BOJCcnaDZOPWdETTtGPFhudFI+ZGQuZlsvY2drY0lLbWpuSHIt" + "Y3UsTT4wTVUibXJoXXFFWWgqQUBccmlyL2BKVSRaLywqRW0+JVxxZlVmKCwhVSo3TUpWMVVoJidNREMlLW5aUD5dZXBVbVMnIzoj" + "a2VRZV5YNWZhZFMrTisvMnBMPUFmcFhWTyR0XlloJXEkJ29lUDpJYSwwQiJGKjRDZm1gL1EkYjNxSEg6cEtNbThxTVJDYVtrPENX" + "LkorNFFtYDIhZEQuRFNndXIib0BGQFhdPiNjJjNlcV1nYFAqIV86Oy8pLDpJKi05Lz5Mc1pBTHExLWMqai5uMycuSS5AOys9azlX" + "a1RmLF9UNGUyanFjbSgpNjAib2FSNUQ9PXJxdCNfXzpETldUZTA3cyRQW1lmQlhfJmpGTGdZLVgqL1FATT5TKHRaUDUsRUZDKU11" + "bjZZInFxVCc+M0xNMS9nJDYzV0A6VyNWSkhVTjlAZ0RHLlRuLTFYWEZmTFRHVVFoLGFZQiM8akh0MzFmST01PHVAbk8+YVMqK2po" + "Zl5Sb0pAaT40Vis+YS5bQGYyV0NlYVVSWnQrVkFMYFRdWF02WWBcPi9fc19GcD1CYlolJWZONklJZT9tWkJVWDpWKUVTRSgpVClp" + "OypDSXIxTDkkWChQNzMkJiNdMzYpSU5ETGciSDlwJTA/QD80YUImcmx1SEddcGV0RlRZJSFPaSJqQTdrVC0zWjBgUFdRTEs4YE5m" + "YSE0akxAREVhL0hZQ3BHVFBkajVpZGRLUDIjZWl1Tk1hRW5FOGomXS88NU1qXCNgTFx0KnRcP1szVlEtOWVuVjVpWUtxPzpjQFZy" + "JlgybWQnJlRTVXQpOylbMXAxI0BZUD1HWWBzXSo/QVNMNj1qJlNAKEVrQjZFNSx1JWtvXVM/UFRBN087Sk1WQT9fMFc+XFlcMS1J" + "OlYxV0MtYTMtYSwpVHFdXEE0IiksIydhRypqWDVnKT5EWTFCUjUpNkIjWS5AM05WXWhDLW9aJmhwX1oqO3ViK1Y+J1g5Ry0jRlJj" + "am1AIltEMnNPKXRYaj0+ODVjakBQQjU7Ll9QclY5TjI0XD9OWVFEOihFTmFIS2U/KjBOcCssQUlSR1tgYnJXOFspcWM8TV8zKEA0" + "JjtiOkwsZyI7WEklbzluc1MyTCw8YSw6WVYiUlR1bkc4KU1nMHFoRyVkMUUoX2VTV0FIMEROK3EndFZtS205TyFwOV1kWXVYLWci" + "SG8/IUtZKzVvcjxiSWcnT14mY05FaTtNVSMtP045Xz1ZQFthTDpxKGtGVidMVzooUkwhUE4+UWxVJW9ubHJBQz09YHBcZHQ1YDRx" + "RisuMmtQNTNWTU8/MVMxMUciMjY4bXM8MmUkSFw+IyRDbihWUEkhRj10X0tZO09GYiRZImI+ayUnM205RjYjW09ZMCRmXjwvRTY+" + "KW82PTRUUldSVHUyMzJDKkcoIzRQN1k4TTojVGZEYVoybjU3R20sK287clwiKiE4NF42MHIuMEksXjsoKm5uQlIkMXQ/OTllSUoi" + "UkZhaFAhUEwiY2g9UCFtUk91Tk9pcGpBbkVyOjFZInNkLTYrTlwuWnFeY2U4SyVDOVVwMCQxVGNCdC0tSm8zKDNDaSYzYmRlYDxs" + "azUmLTNPZGlHIl1fL21NTzNlUT8kb1IxWyw+LzE4MjU5OTZvLXQuYVgsaSVRXTRbZz9LaHFmJmFfaVEqJ1ZYRCcuQFpNVi1kaCFl" + "XCVSMlMpQHRxZFZiKCpyc2hfZG5UbVVgWSRfNzk+VVoiNTIiaXRfNz9rJkEjZSd0ViFHP0IySSZ0Qzhdb15NI0BqTy9iLE5uNEAp" + "ZD43QVtEJTFqJGksM28/SlckIyMxWkxcaTlhZFxUTkxTKW9yb1ZEKDQoTlMrbTZqTjQoT3Q1K21xIzpfQj1hTiJdSmglLV9aNmgn" + "JGAhQChQPGJXQVYrMiRVbVk0NC1TM2BGJUxeVl5JQzFILihoOzUzbDhGWzMqO285Ui5kUFdETEMuakdEc0lOYE8jaUhUY08xNDx0" + "QEkyWllvUnFyUFJWI3FmVz8lNyVwWzJXaFUhL24pPFIsTCpzZFRQQ19DQT8oMFJeSSk/bVFGSVBHL3EuSkZaaCd1MGMuU2lOPmdu" + "VzZCOTVzKHJKXlA3VmZPL1lgU01zV2tOZiQ9X2RxXmlWWF50TTVZNVFSMUs7bixONmdnQEdjXmhLYzlWPT1wRDRaOTNqZUQhQ21b" + "PlNSXEQ9VzMkaVkja0AlK0plcHImUl1jOnFOSUIiYCEpYm0sYGFDcUdoNWQuIToyKyVMazRXYFJuOVojZUAjXktxWkpDQFFcY288" + "RlI9MjhUaipCSWM7YiYoUCxvKidVL1JMTU11WW4/UmplbDlUXGMzISRdSWNYZkgjP1hNSV5fYVtMNUldXG1BM1FDQTFhITpgVEtt" + "Vm8lXDk8M19cLUgqVVVHck1wLCFAInVJUz9cYi8vNCg9MFNKRVRNcDBTdWAzSzhOZFVDOTNhYVJscj9UXVtYTl9UaU80Yk51L0ta" + "M1lhLFtFYzhGQDkiVDo1QStlN0Bub3FRTENEO2RQJF5DKjBLPCpRdSgmK1Q/amZHJ0k7QExOMUJnLFVyUVcyVjBrJF1gZV5jcClW" + "byl0bEEzQHBERzxOSCE4LmhNOEpnMSFPNkYjOHFWcVwnUCxdakc3WURLR0xXInRWY3EwaiQzSTsiPXFKOWhsMlRpLVZEWyYyIUdZ" + "YkVVWj4kJVYtNlNHImBbbEZvRS1bPUg1TjAoNjg+Q1JQKnBQUVRObSR1RlMhYTpAPFxIPC9TUUdPQVllO3U8QkA7dGNxZltla0wk" + "X3RkRyUxMGQ7cDY1bDxlL2VyLVNtdDJqcmBSRFFfJVVZQGNhTklzITp1dG0lZC04Wj9NJzZxLXFZYkZSXyMxXCJVR34+ZW5kc3Ry" + "ZWFtCmVuZG9iago0NSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyMjU3" + "Cj4+CnN0cmVhbQpHYXVITHFiSi8kJkg4NjhAXUUlY1BGQ1AqaEFaYyQjIiheciNbaWlHJ2lNRSEoT0xRYHBFJCMtclNvdU9IWTh0" + "ZSYhRkwwQEpmYVVoZ0A0QU8hQSZsKyZTWTtAdDo8VCoxUldhKChCVl0zLy5OZipoM1o0cm5PUGQhXWBPVVk4VD85ZiphXFslJUNH" + "PW90YlNlaGZMO1hBJUAuaVZuOUFMXDpOYS9AKE0pLDtgbHBsZWQjN0Y5TCtYZGosaE1uTz9LQ04hUEw2PEYrQWA/JDhsM0ZROyNK" + "Umg2WSVlQWEoXV45T1tFb2ImLksoXVlINCxoZC4oO0khTytwP19EbiIua1Q2QClMRG9jSSpZKmtlMDRTcF5CO00nJVU/ZCk2ZiUy" + "KU9wLEhpcT9EKUUhK0ttZkBRNE0wYmY6cGtjXj9MbTdASXBtJ2ZjX1JRTD5jKTVmImNPI21hRHRoUV9tVS8tNEo/RmJOTkBIX2FD" + "cEVQXEwkI1gkOXMiNXRmUmVWbUgpWkQ3XG5IIjklImdPJ05PMyVkJz5AWDUyXVQvLXQkWVAxXzVZVnFLSFpEZGguRXVXX28uQFQs" + "NEQtQSd1bzAhRWJuT3UvZF5sWFYucFcxO0o6U2gqT0V1ZGhDJXBGQiZRT0lKUk4mREEoQTdMMF9MVi4wPihrOj5JVz5Jc1w6KkBF" + "WiZAYT8lS3BcT0BVIUtkWUNcSD5sW0ZiYmFTM1M/KiNObzVsLTNbJV9KT2JOQDxebyhCSjMuL1lFZy85PSQtVCFxRikuMzMnKXUl" + "VjQ8VlEhYElfITYsbjFsb09DWz5XYmsycmw2PXBHWkNTQ0ZSTlopSHMicyxYR0wkY0Q0WG5EZy04cltQRiJQMS0hIylHSXIqSiVK" + "dSMlR007TS42XkFXdXU9R2sxW0dhRmdDcl1fNj0+TFI9LDAkXUI3QSYraW9xcj9OTldDKGpkdTY0aSsmRD1gXFpsZ051PUVBQj5j" + "TWcqIlBsOyVVPiJuVzZJSTAnLUI5Jl05TkZmdCRbUzpAMS82bjEzUVc+Sz9ETSM/TnQvcWYwNigsWmY8XFVQODtRRjxpZF5ja1ZZ" + "IzcsW1RqRjZbUGRnRjJDV1lzWW5nVzVCPzlDXXVvaG5VSEZsMzNHaThGdW9zXFsjJSgrOE1aLnUuWiRgI2lkIlJkYVhVSFMjISJQ" + "akJXYSVVVmJBc3FvdUpzTFg3TilaKko3MUg4amZeUT9UK2RiSEBDNTtVLmBVZHJeYz5GSWxvRGc6UClCMideNWJzLj51IXUnVEk9" + "KDAwT0U2T0NxSz1TYU0mITRELiEsKkk6dElyYERuU0o5OEQqT3ReO15rLjo7cyREcUFTL0pjL24nTUxSJTRETiMuQFNwc0tkUydr" + "QSZRXlwwaj4iUEc9WFY/MyReNWEkT3NpcDpZRTJeXT9TbFxJOSNESD1MOz5kITQmJ1g4UyRYMksuTkkrY0UyTyJ1Q2g3XD5xI2tT" + "Pj4zPjRRUVZLK3A2TzRwMS9sZEpxNWdDI1QxJT5JKlsobU5hXDVKK0dlW0lHQyc+Mik4aTlPJUs/ZDMqU2QuX1IjPylzQU9BclJA" + "P1VZOWE9PXJeU2dxVlRfU04zcGlHNVdAaFc3VWkmcWRSbEMzMkxGKWplJyY7O1RLXWY8aCREWi9sRlhEWDUpQmtJT2xnbkVCbSVR" + "UGBrZ1UiQXV1ayNFJl9HMzdtZStTKFNQJCYoODNsViRYTjNfZCgxTztZTjMtImt0O2QmUWUqVkBaaCsvNm9LUk1GJmc0LFo8QXBo" + "XlxGP2FAKCpPW2gpKFRnOkVlSTJgKjkrV1xAMmdlWWknKmZYJ2dKWiE3O2VTVjk7aE5Yb0JwWikzYV5RcmB0LyM/ZmhJZiNETD4x" + "PUs2cFhIU2MmM0tFJiY/LiFXT0Q0SUwyVV5PXyhaVmFPckY+OlJMXDJvXih0aUZmLjAiKEc3TjYlMm5HIUU2PyxWbGE7W0FfJm4u" + "SVFkX19ZRTRfRTo1W1ZrTzwrVz5xISFjLUpURE9nLy5ycFJOKStQLnQuaFxyRVYlYDRVKFdNZEYkW29qJ3JVXUhfIztnLzllUFFS" + "RnJWPVdgbydQMyNeIUcjNF89Xyx0S3I7ckEjIVRSXWw8SkdXMCZDYihUUlYhJWYnQWhsKE9sclZrT25GOUc/RHNXbTFyYzE1JFxX" + "MCklMiUvIjouRWtKcU9RODVDXjxgXyErUnNMQ3FoXUVDKFJoZmhKakFYZjwlcyJRbF5eLHJqay9tZDcmZkg6WjlkckJlLUpJV0FB" + "dUJBNDpJRj1EPClyRzQ3OGZuTWpKTSRGdT9cI21OVT9QUmtdRkZJP3I1RyNiUUxALm1QKzNZK09LUDkkXjxqMGliNytQSl4iS3Iv" + "MDMpPGNeM2sxZzpiQmZKZioqOUluQ08qWEFRJVt1TChyZEZfPTxPMzVMSzFYOFIiYCksRU4qTltIRnVLTjVXWypNZ1Nca1QlYXRL" + "RE5TSEZGQnFGPE1WRz8mRGtAbEE7QFUyOkxcc2o+QkBHPSE5UG4ncSNAXUNwJUglSStoYSlWMmJWYF91QTZUMTw2ZV1UbE9qWS48" + "VSlsPVQyVUk4SVMnUj8sVDZvdXFpXD9IREcmIUpoQmByXFlMUVkldHErJWBBXUBsaCZdNSpGL1gpT0NhZysxXTFZK1xWOUswJSxE" + "QSwqLiFnajh0Vl0hZyJnOFVJTF8rOTtdOjhfajNbYC9URm9dMzIsLDhjSW5BIkBUWC01STRdazVWSktDSThBMHEwOmooY0YnJDJT" + "IT5MWzs7TWFTbXIpJkFNMTQkYWBZLSNSNmpncE1ebjNKRCJDaSEjVCVhX28pTS01R1cxIS5KT2NAaW9ERkJkUGZfbFksLTtgVite" + "azElcltlSzBWRkhmaUAhUC9vbjM9aWVLR2hpXGlBLkBRUSEhMkY3OmspODpDWFleVHBQY1A/MT4vIyFJJFFKUmpHOFVlYVVFaFpr" + "YEI0TFkmRW5MNypIUSJyUH4+ZW5kc3RyZWFtCmVuZG9iago0NiAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0Zs" + "YXRlRGVjb2RlIF0gL0xlbmd0aCAyNDc1Cj4+CnN0cmVhbQpHYXVITGdNWiZtJlVqQ1RlNU4iTFpsSXBVJE0oRF9TKSpGVVo+aj1T" + "SCd0ImJlV3NDT1ZURS9eNVglQjBcZ143V2B0S1hOIjlUOGdaSXNCIzo3XEVNSjouN3VwQEZ0KXFKZjRPSUxbYjNDJkxSZ20pP0Ay" + "OVJnNCZyOzEqPVBPamROOT81cictcVgiZSt0a0ZfK05fXV9qMzE6K2RROmJITixNSzkwMk0tbVVZSlgtNTpaMFJSTUxBZEtAR2NC" + "YkBYaDVObjQnOzIkODdiUTBGLyk2VCFGOzQ8Xi9HKThxX1BdTT5ybmRKPyxvNVAhWkQpb1FJWXErMj8tRFhkMmFbc1JyUmg+YDNX" + "NlUrOGplcDljSFYocTxnaVcqJ1RjSnA9L2woPmBHIThHc3NGMFtlVjE5WDZjUzgoW1VebCY7MjFdOkElclQiaExZdGpvKEUtMEJu" + "SlJLPUA9ZFcpJEdYM0FSZiJBYlQ5JTlUT01ETjBMIUVXJzcudWtzUEpKWS5rTF8uKmYqMXFjIzBsTDhwT1JULCpHLm9jTiRQOEgt" + "XmojJ1ZHdF06WlMjNk4kL1xWP2pBaUYjQnE6Q0NvX2VKcitQPDksUVJON1lrKzJpRihvX0pgPiQiNyNqPGFzTm1kNDxvUDlBLm1u" + "OydsNihXN25pYHAydCVnRkZAaXNENkg+ciltXjoqRF4kLlM4bnViNF5yMDhxIjJmLztXMGAuPDQjK3MxKGFkamlcPF5eVDxwYFlF" + "QyokU2JeQ0pVcFwwbihWWzhWXlZRNjYyISdUOUcwJjlAaktnJT5DJ2wxUyFKV2JrLyNxSENUTjxSTC9WIy06IVI7KVYndGxyQCxk" + "QWs9ImI4Q2VhOEI7QS8jKStgNWhcM0E9X1JSKiZPPj1BIk46aHBAQUxtJUorTE9NLT5yISMxKy88Q2goND1FYmMlI2lrXmArU1VV" + "MVdaKmtqYSo6JEJyIyZFIyIyX0Q6NV9EJD4xUD0iLnRkK1hDak8yaDZSWEhSP1BbJkJLO2YtPWpSbzg5QUdQPyEzVSNKcCUlUzNR" + "TS1vPGxCNmJPZiQtSWpQRUVVUzdNQiRMUVE9LzNqbFwhL0hwX1RNLE51ZUZAZy5hWlVxWHREV0gzKFFRUGwsSGBuOFZtYj5Gckph" + "LjUkVz1TWUclWTZNUmkxN0UnXy0vPnQtO0pKPD4rIzhNUXBIO0NwZFFtdT1aZik+dD43UjpvUlE5MiZkTT8nLz1QPk9eRCgpX2Qw" + "Tk4uTk4/ZkdwKUhFYXIkIlIsSDNKYGsoWVQ9RS0tL0UiNCdCX0RsXXBkW1ImW2pQUXRoJ2llPVhbSGAkS01qSHEiSikwNlFCZ2U/" + "X1ZZb0hOOXNvNidqanJuZyIwW2VIaENpUDFhQEo5W2AqKiZJVkROc2dDQFs/QlEjZkstTWRyODRXNHBaN2NGOlRqTGtaRypnYkkt" + "XWtYdUJnWnJNL1MnPTQ3SyotWTs9XkxIUV1uRjRjJ3MhOz9qTDFYR19yT0UpSV4nWjctTzZyOiM9LnVmaS9xPk04SEM0QFRTaGBe" + "cUEvMl9jT2NMMUkqV2xaUDdfPEBrblBkK2FKSD4rYmxOJGIpU2MmLzFcUjUoX2RTOE1HTnBeclROIVNSN1w/RWZcIj0+USxHb11K" + "I0xKX2NcY1cpcCkobytaRWdGMzVMVFEuaE5YN01vTiNrbzVKcys+RGlWVyduSTxZMlFaZ0FEZVpgMmw0OjpTNC0wKFBLJGBDXVFL" + "TGdMazItJTtRTnFlO0FYMkVQOExcOlRRYWJUIUIvTSQ/Im1YIWFeIUo+RC9fVCdvQGNmaCpiNClUYCdiZ0A0VVtcIVUzNDxnWDc8" + "SjpgUSVTaUJIQyMqJzFPUkg4JDZwKVtMX2YuL24+U1NeVmMxUSVIUDguVk5MJyE/VjwvbzN1NTZHRjc1PG0xJmZoQ2IvciciOUJZ" + "IksjWlQqbmE5SUc6Jy50Z0g9MTwzRTJvciZDQExLOj8iM2I5UUItIy1SSmMyZDZTZiJAX1pybGxdVGZTJ25mTjxpJUAhTW4iREA2" + "MlNiUmk+W1ZrJmU5a2hmTVJUKS5UUWo3Q2tqLFNxcV9XczxUcUlSLmdvVl0zYyFdYSRRQWldKmJEYWRfPmlwYT9gR3BrTkteZ0w5" + "VzFIV0FKdG9yTUxIPCVCQSVUNWs9YnBjKDhUOTRBKXRoITAnV1pFJ05CNF0zWXE4XT1HWCQ8Tk5oaTRIKXRZMW0rPTZSVGIyKTBw" + "WiklJnJbaz8jJz02JkRPJUosZC1QcnBfQE1sOlVLbz44VCEycykyV0c+VDg5OGsiYCZfR3NRZEVuOTlmNF8lIT5aXEk4SWQlQmNU" + "Y1ZPSic6SDRyWzNlWFhJNVwicyRecmBPJE43IjwtMlRyJ1ldLDNKNF9vV11DZm5fRmliak1OKW5bIitscWQ7WWo9LChFXTVOXkhQ" + "Z1ZPRGptRitNV01jJ0phLyldWDVCJy9fJWs0KlNXajxuTkgkdVNJWT9uRjBySzlGS0duLllRRGQiI15Zb25sTnNLV0RiTmtaVEtk" + "RnI4LkcyKV1GXEpvTWQ7aygkLlNsW1xtOloqME10JXRZJV9fKUE7RFAudEtKaS9pKGRdZic+MF8mXlhDPGlgK1sqO25LST1YazYt" + "cS9ycHQ0Ll9LXC5bS04/RUVqLWRLUUBLPSRiR1g6T0VJRztlJEYiSGRDVyQqYjdmVzg0bEhtSFovJWVvXE0kNlM3OT85cklrITBr" + "Z0RGSmtdO2NodGI2NT1CUytyVnFAPFFVcytSb0w1azw5KTJmSzlWLiVzIUdbR3BKWXVyPUluLEVrJGBkN1ouUl5gO0hAQSRdNmRg" + "JGJKPmZjZGM6VF1pQkgtMHQoJyU7akpedDcxWjBNI14sUHBQZTUpKG1gSFNsSGg4IUdwLSI2JVx1QXFuL14tdFptUE1qVTRobF5T" + "ISliN2IrWFdEZTEtTnJrPCJRYTYpPVE+UWdjRHA+YW84dCpEM0tvLWRpc0lhNk9RSVFRUmk+IUlyb0pgU2k4bTYxa1VGa2lAMDFR" + "NG5lM2twbWg3RCIrIzNnOkExSCJrPEtWUF5YRm9TTzVERWNQOCFbMiYkYjAiNjZpbnNoS0JBOTVKLkpgKnRKIyI4PiswS1giOCRE" + "N08zPyMhLmBrRyQnKlk4V2JeKFFdbEpsVkAuOVsiam02OkdENjZoJmcndSxYNDckKSxoVFwnS104ZlpPM0dPVUJJPGRxK0BqPihD" + "PU8pcVkpRWc+dVJhWFEtWV5DaldwWDZacW8zVzh1Rjxefj5lbmRzdHJlYW0KZW5kb2JqCjQ3IDAgb2JqCjw8Ci9GaWx0ZXIgWyAv" + "QVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIyNjQKPj4Kc3RyZWFtCkdiITtkQmxEYHMnKWg2Kjs0ZVdIXmdZ" + "bS5SRGlXQzQzZjFYUDouJCxSL2Q6KC9aVUoyYCdgISFhNWIjOHBqTF1CbC5GLTUqbVk9Sk8+PSJnPFY+WGorcEdPUC1nXlEkKz9J" + "ZzNhYEJiYlVbNC4zaHVvOjhkcU8hcGJKRWFDX0MmNS89cnFuYzBNM09dKidhKmEobT5VOVlvQlFOLUBDR0o1IUFQLyxZWWs8JmlY" + "bzs1Sy1QL2xGaUxDMTdIS2czTFMlb0FgZ1I9KWBocC9bTzFpKDsuQytyO080WXRPXVNpMSg4Y0NHZm8zM1lHalZVOkpnYldvMF9U" + "XSwzOWUwcWNwKTQ1IyQ2LFIoTiYhb1VgdGcjaShYPCk/ZT9gVzAqNkoibWZVTE9GXGxzMGEoYW45VHBKU0FAM0QoKkAlJFxtUy1K" + "PCczMicnOGxaZ1Y2Q11YMWZea29hXEksVGxMI1JnKlRiW2hxaiZuMjckNC9AMW5bV0RackxgQVlNNEh1ZUZgOUlbUCgrSEZrTzln" + "LDM+PEtBXmlXdGJvOSFPSDQzIW1bYjVFY0FcVSMmVmFaIUZiLTQxYzw/KihxIUI+MUF1VlpJWUAhbSNBRCglXU45OT4+P0xzcyFn" + "S0FSXmp1KU8oYUlYbSskZzQtLWYuTlo9c2MuTmBEY2VZIXU9TGIjTzgyPjFITS9jOylIaSM7LGlZJEcqRV40ZiptIyM/Ji0mKGBf" + "cU5iKDVobzteI29qQ0opIidiP1JoLjpuNDAiTTU0aUk2PDglM0xQXyxbbW9nSS4+WHVIUjtgWGw4Sj40czYxWjcxVGozPUJmVy5w" + "W2U6V15bSTUzPDw2V19xPG49Skw+Ti1OPmNzS2VjVi8xOGhRc2csVzU6Py0xKSFVWGh1YWA1bzItJk9nJT8/MGxHdGtEMTcmZGZk" + "N0UsYj8qUHMxMG4tRmksTj9NdTFWOyVySlVnMFVtXk84UUBcIVsiRl45cCRXJSFiMkQ8TytIMmgkWltUTDhYVjxqWEZlSTI6WEMn" + "c0ZjWGhcMyE6TDU5bUdtVlFVWmg5KCI0b2BIIjU2YmxVQFFsLVxRVXVzOiZTKSVHPyY/OWdnRFg7RzpDP2lpPTdoUEVHKUxYMTMx" + "LUg4V2UwSE1BbicwRnJmT2Y/SytuLDdEMHI8Iyoial1nJ1A3aU5vXF8xJ08lMG1kNFVNbSlROmV0aic3Lj8mZS9AM29XZDYjPlQt" + "VTdXblQ5LUAqLkhrNig5XlBrQk5hMVkkRDxLYltrJ2Q5N2YwM2ExUEFzPj5YMjAiO11HUCg6SGROQkxfPixbPy4nUWZYQyJqRjJO" + "RyUkKCszPj0tVDEnbDVfblcpQnI2QFozKz5lVypKSmVQbT9CSUIoOzdoM1U8QFIjb2ZHYzlHVUxkVF1KOEdaIyJOLisqLWdzYW4t" + "Sj1BJl9lXFwjLF9lbm9LUEtDUzdgLzM/YWNENnROdDEyWUZUaU9yTjFgMS9CR0w5RV4nRiUxQCFDRzhOVC40W3BbUilMQzNvRCVC" + "KkRcMGxnUS8zbCpcPDBhYD1aPDBaQjpgdHU5JUdBZClaYGYqXEkiMXJRPyc+ZjlgJnU1PmhPJ1lrUmcuInVCUyg+Y2Bhb2tuSCZR" + "NW01X0MzZT41OSYpUypGT0hdWVxWR0BQOWFZWWdCb2RSTVVFNlJIV1YpNFROLTViRCNFQlI+YT0uR2ZrLFZDNV4iM19aUyUpO2I8" + "WlZOQlotMzhyU3FAKVJuakpWXHNGO2AyK1pbakNNWStwKmg6YDdrPHUlNzZBWSNyZ2I9JjkkU0I3OiZKKkVnSjQqcU9AKnIzOGlr" + "WUw4WGZgaE5USmdMcDhqYXIlZERJbWpqX1JkW29yJkpyMURnMFYqKXJARypaRE8+LVk/Pm1KcjxPVjlTSlsuPGpzWl02ITVmN0NQ" + "SkloLUtecktVQC1jMEJKKUtCJFZOPzNFaSRTUyhrOkQmR0ZtYHEvK2FcaCFuSTNuWUI9M1htSVtUPWdIPWksbmhRNVxtWGQrOU8i" + "OSMzWyYhSihNYyZpZ2NwTjZAIkpYUStISjV1aCwsJ2UwU2NzYVV0ZS0xMENtcXE8Tk8nZmtoXGNka2hMJ3IuRkY1Rj4pI3RWJFRK" + "O2lVUkMtQEhxOiQ3RXFuLGtCLiNYSz5aQS44cipqSC1uRy4lW0M3OFJIOnRXQTMzdEwsXXE8ZTVnLUY2TydLaVE7OEJIUE4/W2xr" + "NTg7UUVbTFhOVmIrRC05WCwkSktzTF02RjlETWZlRXM0LCJZdVVMJWRiPFAwZzU0PWVWc2U7Qj1lP2BfbiMkODc7IzNNWmBlXEQl" + "ITc1UEQ0IlMrUzora244Z0NYLDU0dTJgUGBmaywjKSM8RlUnUCRha2lfKDMoMmJOZVdWOVJmQCRYLks2a05uUjptXnFsNm8tVzdc" + "LUBZXWt1MlteTU88Q2psLnVtYF84WVtbbS4nXlIwTiNAb14/LiQ7QmgwNG5sbi9wW142UE9hKChpcmxqZ282ZFBCJDdaSSdcRjt1" + "aHIrSFpQKkdVdCFhckk0ZCpxUHFMI3AoTjFrUUIlNEpLQCFaJ2NTVE9GUm5UNjQxYkpCc0J1bj1eIi41X3RZQmIyajM8YUxXYTNa" + "O19NWU1nOTQmWD9tPEJMPEYwO151NXFRRkwzLHJ1XlNeXSFmcS8hOiUvR2RvI2lwJzVpcjtgXEBNWyppRD5lUikrZHJHTTJmTy9x" + "VUFsMC5wTmw1VFtQcUk6bHBbZnVkZF1RU2Q/SiQsXVVHQChzWyVURURvaTZOUUw7b0U+VTEsc1gzJllxKVVdOCxtSTtZSlFXQU02" + "OGU3Xzc2ISxFU2c1NCNGZ09pbSNtOl8lRTUnRzNVYURpcTJAMGkrJElyMCE3QmQzPltOajteITIvKFlTW11EYS5lKXI1OD1qV28y" + "PWBtRXRfVi1YP1d1ZllqRURVJi1xZzBmXkg1W249aC9iNj9mJWBLWzF1OFk8XFdiN0FIN1pUJSsrSiFLRCQvLX4+ZW5kc3RyZWFt" + "CmVuZG9iago0OCAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyNTUwCj4+" + "CnN0cmVhbQpHYXVITTk2OSxPJyMrNkVvSTZWLmFUcXE6M0I5TnI5UW9FODhlWXRpKExOZ0kvQWxqa2I9PmY5WzZLKlohKGk8WUE1" + "Y2c7bUJTOkk2MWZzI3JZZSVTSnFMaGZJIiJdaCgrXTFFLDZjNHRGVS1EQjAhJTdTRGxcZUc/U21wQiRSNFJoY08nQERkLSFaPWAy" + "RklQRVNcRyMrdDBuciJrbnEnRT4hUkAkUXNPUmlwWzREOWpyMnMuVG4xcC9AMDFFRWBhKDZHQkYoXWxfSC02clc+dWIjPU9DN1Ry" + "dT4vYUBLWShoU0pJWDxeMT9UNFUldTEnI3RDVDpyMD9ZNUIjSGJcRzZlYjE1R1w9Rz1iMSloYVAyPzlDV3UjJXBfcTlxITdZXlNE" + "MydtW2A5QFUhSnJvUzY0MDtXTSteXT9wRkxsYmM4KjxvN1dTaU5ONy5tTSFnYSY2Iz5QUjcuNWdWbyxuYz50JSNzJ0ZwJyIxSFI0" + "Vy5zR1d0KE1BKj4qTicuOy43Sk08VEM1IiVyKG10OnAoR0pHJ1NWaU03YllDU0R1X2pXMHE8aFtxRmdiS2pQZ1pDWUhnX0hmZWk5" + "UCx0Rl9JXiwtUDRcME8sMFAlcjxOXSUyKVtpbEZdXmFsNm1IUURlOnNAPmZaVmFKY24kX2kzLz8kL2JSQk5XQ09mOWY7JkNdI0pL" + "Rm9Xb3QkPUoqLCJAdVxKKigpV2EtbmAqOEgwR0F1WyVvXiJeV0gjaUEiUCZwOTZLaE1RK29eazVwIVdkLVpsYTY3PE5VdUZcO0ZV" + "W2RtYm5DdGlOWFwwUFY3J0kpRkhrZTsjTi5LaSZUSzZUJlMhMVhkQVQ2UWkwVilRTTxSOSNnLzxcV2E0WWZRTSxEUkNuMjIwdT5r" + "QSltVztEYFQtbVtVSExoI2AtVkBObWBZcycjL1FEdFByQGxqNjZBX1hdQFNHVGUqSFpXZDRdamJObUhQJiU8YzFxSTpqSj9rUFVa" + "UWwyPl4iVkdOcSZTSkJjRmk3SHMpZFo0LUg2QTRSOjYlYkNCZjBBSEBGXitUWE9XXUo2Ky4xMUZxOExfS1hhbGMyTGJTL2UpLkRA" + "LUZgXVInNGI3OW5CQExRPS01QCkwTydwYV9hVDA2Y3NOakZmOFNTc1BRNjRzKDYhL1MwW2lcTmlvPjokV0wyQj9SS2ZtbV05SzEn" + "JClJaU1bJ2pnIWklIUheIV0hYVYnb084bk9vT1JzOjlVWjtUIjBRVEo3PkUoVFRlcGliI1VRSUdWZkdJT2pqcEdNZ0EjP10sSmdt" + "YVIycW1vM002X0JFXV0jdUhWI29ocHNhZz1vYFsqcERPSCspMW1rX1JeYFgqaWNNR3AwbS5qN21EWGVWUGI1XSwwKG80UGNgVylj" + "JzgtRDdsYm9kczgqb19mMzM6aDMlUkE1OlRaaTkmNDI3P11CJ3JBM2UwMEdYPnRPPnMrT3RGJDhqcCcuTnBebjQ0WnVsTi5yMCRN" + "XWomRyskOWNxVEkwVCUpXEoqR3FydCFCYDpjKDtFTUBxby5yUlFyVnI/X1woYTYvZkYoSzA/anA8ZztgOSpCMjQ7VUwqYkYzaD5B" + "Lj0rOE1MSWo2NzpfaC8rJGpxYGN1VmVBWVhOM1JFRGNzSUFPTm02ZUcidD4iNFRvLCdFXDsjWj1Fby8vbW9pV0RyLiRnXyJDUWk4" + "O0VVI3BNTWBPSD1mP19VNjhfRUs/Uy1WLydoMVtOOlwkV3RpNEY5OVBdP2glTWMjYSVpZ0pZS01jUkY/UVROZGBrUEomKVBhWjo1" + "JiNLI2xjckppc2VFL0NkaSRVU2NpOSJedXArSFtUXDVEMFMkY2pibSgrTCRedWckTkRZXEpDW0M2LVF1Qmw3YkleNT4qaz0wNU40" + "YSM3bmg2bUpWT2tbMyRUc1dzTyZaM2Q3UVwvSG1ScElnTlZuM3FYQyc7amBnTlsmJkgiPHRPOENiVWMoMlo6PStUK0A5Xl1JSkRW" + "TjtCW1Boa3NhJDdcQSZDKkM4XSlMLmVCUnRPSldnbEYvQFRoQHNEMHJhclFGTjhYQkciSChMQDY+QCwxYTcpWSlzdCMqc0JIYWU1" + "ZWdiR2kpTCclTFBPPz5DNWUxMFVkZCxhREpvLWNGMkFOSCJDYTNISTkoTGpETFVdWnVgLVxeREhgV2hIQWNLa2s2JEpqaFRAcTtm" + "RkNxbWZNZFVXb042UWpDYyEvYFZgJmdXTnQoPiRCSVEiPSNsJTZrLUNxc2VSRFI5Wzdtc2pkJUJGKUg/R0YzNkkxS0IpbkEwMz9z" + "bCNoVl43T2RKZ01GaiIibzxRRiZEXlsuTEtOalE6a0xNX3JxZj4zKD9YZklZTHBRZl0qXSljSzpCXi1nJFtiZCohNy5PM15qLGNm" + "UGdQVmcuaSw/UW1rL0JdR3FHJSphbTlNWChVMEBObS9VaVE4OkFvQUFMMU40bDJWYFpZZmdlRWdYW1taSlIkT1VHLU5pXSRoKVdQ" + "Zic6PTNGP2RdVSMkRlwzITtiMlo0JVFyRDc4RmZKJTckODQ7N2RDKmtqW2ZSKCtZNm4wOiY3PnJbKEgraFNSa29PLHI9ZTtlPDNt" + "VmpbYjdsYkxdJiZQOU5pOjUmNmosXm9YQis6PiwnPGREJzs2IzEsUWFtWzUxN2NsLGlnOWYhZGRMMC4lRj8/bW5iXiFtU09CbTI3" + "SiglJVdQYUdpUEIuIWZOZUZvITcmYlY0UGhEWkw1J1dtOnB0TVIpSV0yaF5NXVBeYzpeWk1yTGlkRGVpWyFkVk4sTjQuJGdcXENT" + "Q0lEZyJbRSJpayYnRGlHTk5EQVYhRl8mZ0VmVEMwY2JqVjIzWio8JHBZS0RRJEkwSChFbV9hX24wTy5iM2JzcGRIQFlHKTsiWzdC" + "PGpzYzQ7JE9bIzdAbD9UNSNbXGona25FWyhycypsSyVbTilmSWtLMUc1bzAtcV45SChkTFlRaGdlKUE4USUqRGNYPFNfVHFcZmJc" + "Km5LZkFgOkhyQDVNVWtWWEhtNGJsRU5bMyJAdGsuXSFeLlRBPU0vN110KWQ8YyVtLGJTTW01ck5zN1E8NWVhJ0MmY1hFTy0xcSR1" + "WStkUkVbWGRyQicvcCglKSlUQSVgSVZJTj4tOyQnIzNGVlRVPDNcJDhScmBVNTtlbHM+L0dLN0JNXkUtaSxtQlMxXzBAMTQjVFs6" + "WGInMy5jVGhpKj8/VmoqcTNZaS07OGgpWCVGWiFaZEhOWWdSbmxqZD1PZTRvV0hHVC1hbF8+U2hPWlA+L2Qval1CXC1cI2tdOCkp" + "VkhfXXVeRCdScG5POUBQK21GMScsZzdaT3BVMGdbSytdcD1XRkExP00rYDA5IWNXImF1Y3JicG5uOiZyOE9mSz11SzlCVFUtTklm" + "VFddbiY1fj5lbmRzdHJlYW0KZW5kb2JqCjQ5IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUg" + "XSAvTGVuZ3RoIDIyNzYKPj4Kc3RyZWFtCkdhdUhMZmxHaDooNEZlOWdudGpXY29sJzhaIlladVFDWXU5LVcqP1RlTkUmbDhcY1Up" + "S2FgSmFRYEs5L0YpRCgmIVNQbUQuMVQhPkA7RmVtRi1rQGI+RVhWJ0MmYCpEVTcybnJqJHVcaFY6QSkhOGdtbFZWXVNyQElwRFlC" + "LCg6KV1UWUUtQjVEVEIlS0dWOEslblMvYTNkc2NxUT0jYVBmNnBGX0ljUTR0M1BLSUYoZ2VrL25WXzs2M2h1RmBbRVxBcTxxWVho" + "QyRFO1s5TEpHWlU9UzA0PiN1NjNlWHBxMCVlXWYpWFdEMEsvX188YTpkSD9INVAxZlc/SmthLjgpTVxMWThITGJERDZCPGAlaGA4" + "bkFcKVslKihuYTtVTjcvXGNUPzo9NElVdShsJz0vaDIiXG9QblpqLWJqZiIqRz1Uc2JoYEIhb0RYWCktNVc7WGRGOUQqME9IR2JD" + "aFRyZFtWNjNAOCxASjooZU9SKmYiLCZvSDA1dDNNI2BqWz1eKFgkK0duZGZcJisiN2BuQ1puNkdtcFZTMk9DNitfPitMVm5bOyVg" + "aElbazUuOFFHPzBmZkRxNlghUWBGVU5DbEptWF9FcCVrTjFaYUZadXBxRFY+SjQlPF40JSlDPjopR0RtSGwzKXArQjdrMjs2byhL" + "JkUwTSVOS0llRUJROk41Il9CaS0uYXJGX0MiJ0ZsQmlCX2hSWidHcV1bXVkpRkM/bCNkYnA5YT1hZWxPUTkpVE1yWDlrMDdecFFs" + "U1xzJTouLFA+WGJCVkEqLEUmcVk0JGk9c0xbM28nQ1JEKThWZV9xcjE+anMpVFo/XyRnKWc8MTFwQlAxXSUxQ2E7YmciOWlJbm9h" + "N2IyKz5bZWMoX1JqQyw5N2hHcFM2byhMOyc7V201Klk5Q14nRC51NTlnNEViT3EmREpSSmtGNEpaNltPMHRLb11HNDYoXDE8TGxL" + "VCMuJEVYXEVcUytHW0xyJnUuYiErT29fMCJyT2tfNjBjPmJONkRRWzsuYmQoTyhxVSFwcSlXS1BNa1suVTthZVM2WWdqMlBKXiFv" + "TTlbTFMiW1hJbS1fRltzODg0LyptJW5SPXImLzhTVWMhUDtSOEBJcjVqXU9IYidUOzFONmZXLjJib3FpW0RCMjY5JStQSE0+S2Aq" + "RWZUbFs/TTlmKEJzKVtTMDBsZWYzIidTZGpRWFxKaW9Hb0hodV1HRzp1YU5qMmxLdTlwRmlGWlVbTicpVUk4N15aTFZCMWNIMmFr" + "RWA3JjFRNzd0VlglJDc4MEJvTFUjTVQsImJFJkcsU11zYC41UCEsTVtWc1NbQ2xdUW5yQUpHbWFyWzJhIl1WMD5OS15HLF8wbE5c" + "KF00YEVwIWNvRC5zdCQnU25oPjchKSRTUzgxKTlMN0stZzVFTEc4P20+KCJJMWNrMDVXQDchKCRTbDM8MkRvKzpDOSJdZE11cVU0" + "Zig8RC41Zl00JTcySWBOJCVgOUxhXU84QCZIJ2xMSHFYMmRnZ0NlamVhJ1UrP0tvMSJSc2dqNSpAYzJBbykvLi5RUCtOQzg3W2ZO" + "JXVvVkRaSTs8SUE3XGVVJ107UiI5Mm8zKWg2TiIqZWRVR1BvWVszaW5ZTF5RJT1BRTJuJjE1bSU1WXRfOXNqcm1gR3JlVV80XWNg" + "ZUk7NGYxOmRFLGlTMGQ3TXJRXCZWRWc4Yz1bPFpEJixddVQ+cE5lYWtzajI2MU5BVDJdXEUuIlJEVUo0MD5yXnJgVEdTIUNlW1ZD" + "WmpETFJmdUxYRixcIzU9JUwkNDE8TixuLlRVUCdPXEdSI3Jra1o0UzAvLjYwIjxhWFYmKyFpVk8ocUxqRmsyai1HOGA5UTNyVzhO" + "JFZjaENZITk6SUh0LWdeLDteYGRxbl1ddTNCRGEpbE88XiQxZStpY0QtYkNZWW0zUnRwMEg4J05XPkQ/TVlqP0FNLXV0YFBgNVJE" + "Mmsyal0pbDA2PSJQb25mL3A3ZGxZLTolTVZcUTssM0QkYXRqRydkUDdRWmBkS0tYJlYoWXAnc2ZaJlRQL0FtLE4qPGlnMGhYUi5p" + "Mi06WzxJTVFBLTgwNSosXzA+UF9qZ0RkKjVCJyhVSCcsWzM4X2dXS2VXU288YV5AW21sSWxVTVxVa2I2L2RNLi0lOiZWUiFJYkZP" + "QFZLJ0ZncEhEUi8wLz1WJDgwaFQ+IjdBMzY4MmssRV8xZmUkLVRRVWBAUFFIYjFLJydDRjQjaCFNRSpDQERzc1JMbCpnYV5uaj5a" + "Zl9QMW9GU2BtUyRyLCNqMlgpOFZNME8jPT8pM0lnYjcyQXBEM21IMUBIO2BJJ3NDV25GVzFrKDViaidKZ2pZVWtfbXJVaGhiQUk0" + "OztdbSwlY0tMTTpBTGovKkJJQUdNLURlbzQyWW5MUUIqaiJsVURbX3JJNF5lJU5lQ1NidTR1JTxyYnF0REBXO3M2NUBqIyw7I1Us" + "NkpxaVcsU2oyJVE0NFZHMkctKUJQOSpPSTdDcVddNWc4QGU7PExbUGZERFQobiw/dEZvK21hTD04WVRXLWdQY2VJaSUvJ25wWF1N" + "TnNGdGNeRDQiJCdxaTFlJUhxQUk/KVI+YmdGTDxuW3RFP29oLXREYzQsL0NIKGIyYGdpbDk/JFhPRClWOjw2VjBQIyQrUDhgZXVs" + "XkxwTTAyWXFbJD4lLlpwcHMzKXUvJ2hjJ1BwIzBQQj9IKFY4K1sjKmUyLCpSaz9PPFpfYyQ4Z1YsM2JFZUptLnVUPFtMKWtIYWA0" + "K1RKdVtHbG9GTFgzS2dFRiNGMXBOWWVIO15UZEA/JEVUTUEnQ3FVS2QvPztNcEZpLENwX09sZSkxUzQxOTFNUDtcXkVDNlwjZUNJ" + "OU5IW19MVVE9a3BHVWdVOU8jJG1eNSlUV0hUZVBzNzMvQixQaj9IW2NhZzMxcm5Ja2FoNC1PPlllKidjTzInUU5ddTA8dDhPX2FT" + "clF0ISImJk1BPVVvaDhGZ1xJK1dgb3JPQFxhPChGTldzcSlBJiRiX10pISg9cS91cn4+ZW5kc3RyZWFtCmVuZG9iago1MCAwIG9i" + "ago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyMjEyCj4+CnN0cmVhbQpHYXVITD1g" + "YDpmJjpYQVdrYmcjRitWVytaOjhedW9PRD5qWTk0SE8kPzNWODlUU3IkPGovcjpNZ0c5SGJPWy5QTmYmXFlSLEFGbVtZRSxqaiJV" + "a0AvcTQsRylyPzhpTTVfMVstY0BPXWZMPmIjJisuZG1EWDA7PHA2OXM9UFNUKVhCPm4yTW1OJmkha2dcKjBHSjhDbyRUXzdeXy1i" + "ZVVzJXQpUEQoKFlCOShjalVNT0k6XTlSNExcMEptbkE7UTNDTls7NC5PYSU4YERxLCIvXmYkaDVWWFpIQ1U6KGJUN2xYMl0jV2ZX" + "SiIkYTVfI2VbdEVFc3BdXiknblAzW05cKykhVVc5O2xKRGRaTkFMLkMuYGU6b1V1Y2Q5L0FaWGRqWChPLjNFUWsobzIyQzE3TVIq" + "QWU7RzhrLk1AbjxwM1gzIyZtYT81cjpiUVVgSm9kTWNcckBUOStNWmRhMykibmlIaFUhJT46JTBebiJ0W1AkWztPPnRGNl9cQyg4" + "OkVvWU5UMTJQNWwrZXFjTGZBQSE2JnJIal9PNkVIPVVzVTZqRFUtPVFvPlI6UzpaSm5PWWkxK29oKyg5RVcjVFdWUzw7O0J0Oko1" + "RmtnSGxJbCpwImMvUVllXGlmYDQuQydEZWlDVjBodUZcViJcaHBNP209Qk1wSDYyZ1ZHOTopXnNNR2peJUFlNWIwT0lVXkpmSE5n" + "XHVLNjpXTSRLXFtsX2dIZEM2NUZuXiNOVE02SCRgbThtXiIjcnEhQFgjI2NFREV0YHAhTFhMUyJxPV1uU1FeMFlbOCdkTyIpP0ld" + "MExfJEctbVtoYT9kc0pxPGBOPyNDakwkZz5MPEsvIj07KytSbyVjOGNnMG5TS0UvTTc9QTRgWjZPRmAtRTVkbj44OC1FWyU4Njo3" + "X1RJMz5NVUkoSTBYKDJwVW5ubWtvQFcoJGBIT3M3UkEvWUxpMmEzLE4jRDNJc0FvNiErbUBiTTwxYTAkIlIlcGs4Wj9BQUVBaSE0" + "aDcrY1MsblVXIzNwcWdiWldraD1UXURnVCkqM3FiQFBnTkQhO2Zma1Q/c1xFU2Q8SUdQOlpWTS4rN2RxbUVZOVxwM3NEdEhfLGxV" + "cXUjNUxpSClZZW8mNzgxWzJhM1xoUT5jJ0dJTD4oQU1DMXBBWTlCaShMJyNaW2EkUi86cTUzYi5HVF1xa2g1X2pFMC1wSUZaajdg" + "NTRqUTxzayRtcipSKV1lQCcnKHU6LWdpK2djUipGOTUmX29pUjhaXTRvIiUzL3BENW5xXChpLkZqVVJDLGM7a10qN0AnRFpENHEx" + "Y1pPY2c/aVhyT0wqcGknNCFbZ00yPUZsV0xDTTEocSxhSl4lXFlaY00oJVlMdTBiWjE4TUkhSGROcEU+YWhgW2soNUE3P1ledDle" + "dXV0YSlOUCVQSVxoRl1xTiFhOmJuL0RSYDtOUDc1O0xVbUdaPTViPk5mJSpRaFRvMy5kXSU/TjB1azFkKzs4cVdUaWVWcCxmXVNN" + "N151YUBzayRLbi1uYyNuUiFYXCtvRm5HL2lfQnE+IyhMYmJXLWg3Ojc0UiVxajUsOks+ZyIwZE8la0wiYlkybzUhaz1QRjlZRyVe" + "bityXjxfbWFuYSV0IixvTVxzPzldTW8+Ijo4VG5SYCRUSVVPJSIkUVJJMlctSjpCVSNXInNIMWFfRlsmNDo3TSMuZzVddSNncydy" + "Ik5HPm8tUUlLUHQ/MmtNRDdFSzptP3AjXihPODY1KEQhMGsqWWxMZm1hTk5nWWVMS1k6XD1XaTQzdDE1QS8hYTkyZ2AkV0YtRE4p" + "KGBwYm1gaCZvYWdlY01RZ0AlNnEmOyZMbmtEJj4sKEZ0MEdEUl5EYkQlb00uTzUoaTlLZCVIJ3A0KGVWL11OQHAqQDsvWEtUYCtQ" + "NUBfLEQ6TGUscD5VWiJiQ2x0b2gqYmdfJWcidTY7Mj4/UXE8Ok1jKmVCPS5aSG1LWWtmcScoQTdDcl8/LSpgQnRSJ1VWR2ZtVGo/" + "Yy9EUCpvKFlYW2RadShIMCxqcEBaUmIuV24qPV9dPj06JGJOX1hPWzkvdDJnbXJzUT0/XyFTZ0g4LFlFJGF1JzpSJFQ+NTZLVVlh" + "Wy8tU1EoJEA8M0JQXnBqbzc/KjFbN1xEXCcqS2ZnPk9YN1U8K1VkJmghTVJMIUdFS2QlZSshXFlPJVsnc0JaOjI0bVM4c0tkQ0JN" + "dCgnWlBZQmFaUS5rYlwrdDxiPz4hJXEzNDZGQTlGPixsVzJoJm0zTTdzKGFUTDdDS1VGckkqXSQlM0QkIyIlUzEjJlhaNEwuVFd0" + "JmNnWl9CUC02PV9STGxFZCJHYD1fZ01yPCkrUG1EJURfWzB1PSZnPUJCT1BXPlRzaDlNPFFzKShkV1BvSjoxKCNZYSJeNG9IXVBh" + "UCpPRCJnakokJzI8U3FUaSxePSlzMTpHOlFPJSJcUHBYalExY2xWQCFjXTNfIlczbiJgW2NmLXBSbUROVCktJExAXFxTajRgQT1h" + "OF9rMTJtKyRjbnBrZWgiUzxrRkswJ1hicT1OVj4uLC09K1ozMjZXUGFrQmtpTiZTNEdPVWQzN1cyZGlWOC0vVklyISs7Njo5Ijtp" + "PkJSUF5uKCtCdFchbT0sJW83OEwsTlVpOyo0PjNBJFJxLWVVRkdnKFFqdS5lUFNuMTZPJytISXBTJWVMLHJQP2g0SU1ZUyk2LDBn" + "am4jOWJodVlTPmdvNTpjMDwkS2ZQSSg2NHBwQjlzWSp1JHIuXERhc2FAXDxPSDBLLmlebHEvNCQqZWxeRkE4VzhuNVhZKCtOZ3Mq" + "Rm9zZEs5c1kidSFjRTJeZmEiPF5hQGQjMFlCP1dQPyM3Zl4sa1VaRlM4OzNqSCcrVmA7Q3JrX2NsLyc6Uy9EOk5EJUM/X00nVUtM" + "bSooSFV1UlVRWnNFWSUqJUpCKmw2TW9wWkxVSX4+ZW5kc3RyZWFtCmVuZG9iago1MSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJ" + "ODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyMDg0Cj4+CnN0cmVhbQpHYXVgVDlsbyZLJyMiMERvUClMOls6Jy43PFty" + "bUNSOkwmcVJJUTVhb0VETzYkMCRgSSxWYi5WcDtjVztKNiZWLVhYR1dgW1NlaEsmNEg4Ll1SSlwwVV1DRmpxZzJCWF10J2hwR0VT" + "YnJSc1U8XE0hM3RHckhyXFdUOUo1KmBYZCpQJS0mT2pQOlIjM0tYbTdjOGc5L0ArTzZzV28qXVNANFVzbXJCLkJgL0xkX207PUxH" + "JFRoZk41NEwtP0J0XVtVYC5CY2dCYVZpUzlsKlJUQG5IOGN0UkRPLmBfVDYpPS9tSE9sMi9FdTpFW1FRQVctKCwldTF1KCEuSDFo" + "JWxySlJoLmElUjVIQUchJUdBWFokVjJpZjU1aUwzMy9OOUlKPi1jI0g/ViJzImtSXHE/ajxDU2piT1ZFcTJSRVxpJmY6MGo7ZkVF" + "aTxDJ2AsKzYnWG5gPD0rQFdhQG80aGhDbElnWztKT1QsS0tkT1cmSi8uKydoRjUjU1gmPTc9SFUqQj5FUGBjLjYhTU5PbGUyXUhd" + "YVA4ITRrRCxZNTd0IlEqZXRbWUBPcUFYWVpUVm1MVUJAcFFJUTFLNXVDQj1lSjxkZThFLWBQI3NvTC0mPTA8dSchTENTYFB1ak5f" + "altbKyo+PzM3YltqTDMvPjRWRkdjNUNyKEU5PUk+JXQjb1VdSlNxMFI8VlNYMT5pWHAhai5BNSRUXjNIUEhhcyQkW3JvcztoPD5S" + "ZWgyMW4tJ2M8JjgmVFtXOzsqRDNWWmJHIiljcG0iNG9VSVNcLm1sY2gjVipQa0E+cz9bI0xTPztyTG07aCExSTNdLGQ0JUNhRkIw" + "QFVsUTQ+RjFPaHVFZElha2gxJHNALTQkLGZNNFEoclRZX0hhXCcxI1wxckJlaDNmWCIoXSFGJDFuT3RvXyU7OUxJdW1DREsrPmYx" + "O2pjaFlvRjVdJ1wsXU4nZl89MSM+V1YmKio3NF9vMTlBTUxPRjpUTGo6IkInPVU7PUBBWVJsZHQ9YD5YJzFqaSREYj1SNStkKWBY" + "Vik8PGlwJEk/ISIrQkZlZFthTmtpdF1xaEpSWzlOLFhTcVJ0OGVSNFxJSi1WZyxHUm5DNDhUTD5jXFVLS1JHVE5Fck5kLCw0UkMq" + "NytrITxKXi8mUmlXME9VbnRGKF9QP1sqXFFZXz9USV0sZykuImpMcV5vXHR1UFxxRy1uciFbImk/JHVqXmMpKkhDVkNSRDFsQVNc" + "PD5oQCVmZUIiZWU/MEs5USxXcmFiLWRqOm4hRSVtOk9ldWQ/aEdsaV1iOUZINjBcY2pwbEdwb1xlaXNcJHBdKiduRj5PJkpralpc" + "SnNEW240KGY9Z1RII01dKGBZI1NNRFAnQmFYZyFbI0AlJS1eKWE1VCc9Vy91aiQidD5rdWA7WmxYPVpgUGNxWkM7JG9jLyJMNjJB" + "cTxdYF4zKWBfQzdYakZdPSxOcDBpcyhbYS5qPk1DQSswUUF0Vi8uUlxMNSR0YV83I0VmbWUoZmxGPFsnZzFJPzxyQT1ZLXM6MyYo" + "IyNaZzwlUjNtOz1qUGNfYEpvP29tUyJiIyMxbCw6M0UvUmJTcyE3V2ZbREdUQl0kUzJGN0RUcyZAWUhmIURqIlkpKlY3RTEkVnFB" + "SGNnRyJqXVc4dFV0bG8nSVJCQyh1X0U+VGNKQHNmN2hlOEohYDQyXzlcTXEnTj5BPSNyQl1URCk5SWBxQHNSO1NwS0pKY3VCPSZs" + "Rm1lPz0wVC4sODBMTkllNWEva1hrWkBVTTlDWDInVURecT1OMjVgNS4xMzA6Um84VFF1Jm04K0khUlJXZ0tNZ0VNdDIhYG0vKkFa" + "Jyg0LFJgLGdTYWspZCQjTUtdP2hSXzlROTBPbWd1WmRtLDpFXSxgOT49MHQ9XHVlYSZKTkJybkE0cSY6cDwiTm8oREZtM0BxSkRV" + "MSYzMW5GKThTOVZtKFJlblEnMzZ0TDZbSmVATy1dc0RDLF5cSFxPJkliT3ErVT1qWWIrPEsiYlBNJVY7UStyaVg/MiIlVz50cGNq" + "JFQqc1FBciZiY09cNFdnaDIlRVw+bS8uUlJDYyU9LD1lI3NQRVVkI3InNmJLL0NRTUduZjo/VCw4NStfVVwyOVwjVz4qOiI2RVdj" + "dEVhYEcxMyRiSEImLF1KWmYrKzxkUDZZXltlSiRiWVNaWjxTUT50bVVBX0FXaj8iaChYQTFLTzwmPCM/KSsmIjhfaVMsQU9vMGA0" + "V0VWQS5RT2BGZjk5NSpNUXUzbz9xW2hXOVZvNUUsVWFjRmFvLG1CRGpHTEdKS2tjbjguL0hvT2ZkSnMlLk81Zk5tREg3TEUiQDQ5" + "PjBMWnJHO2ZhXnExZlUqIiptOi0nYmBPOS8oI11oOVM1PjZLciY+I0IqIkFlNG9TUkhSOUBbRzIoNitcVlZcYCdecCcyQXAxI3Mq" + "OkArZ1d0U0U7bzNBa15sLyE4PWwhXz9oJlhBWFMyMENaLisxOG8qU0hIZDMtMGI6TEsxUkZTJF4uKUBmNE03b1EhXWtnL0YmPjAw" + "R2BcXVFwTTpbKU9CS3VASzNUOGxBaV9EYkBqR1E3VkZxU1RWSTtiPk5FalFpcGQhbWptKjpjOjAsRCxJcEs7Vlc/V0c1biYsLW9Y" + "UVgvUFBqIVInPDRKKl9tImJcSXA5UCxEa0B1W1xmKFtMUjVqdVkpWGNhRHFXaklpaF81L1djLDZgUW9fYlJFWzc3a2k5dWFnLU9P" + "QENFV11cNWcxXWdqQV9ZR3VnLiFJaSIuUmRlJ0V+PmVuZHN0cmVhbQplbmRvYmoKNTIgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJ" + "STg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjQzNAo+PgpzdHJlYW0KR2F1SExDTiY0UicpZUQvOzRnbSIyYFBdaSpH" + "S1hiLTguXUtAPWhZPDQkbi9BSjpXX2ZYUDVuJVhTMFxRRmdsQEApYDErLzc4XSJOaCxTVV9lQjd0Z3IkMUpkYVQqcTwzNTZWJS87" + "Um4nKjVkP2shTnIyXTU+TEprSlVBIkk/QENfOD5xYlxgMF5SLjFYcS05SXBuZXVzM0w6K0VddDgmIUpLJV1UIksjdCVHKTNiQmQh" + "REtmPlZeUFtvNkVaaCY9JTBmVzhLdDtKY2tvUzpvUEI8Vj42JUprXWBJN2JIYSpda1FSXVFWPGcmP05ZYFAwbGVAbTE1NHROUG4u" + "UTUlbjRoKjVdWD4uOjg6OGBMSTcmZUopPydpIzljU0RsNFtJaTpUQixIJXFrN3FdWHFhMitZIVdWUVRVPWtKJEEvTyNfYzxAdEwv" + "aWw0VlAqJDRMMlY/Ric4JEZALi8hIkE4aSluPD1dYXF0Nkc2UEpOTyJCS14/Wl9oQjNGRkFJIzxNNWo8PU0pZEtDIkI2Q3VBMztA" + "Z2VXJT8kbWxbXm4jIlIvTURBV2JvLlZQYG5oPFlMVS4tLHJeTEIuIlhPLStXLy1SclAvRyQ/M104UEc+MyVQbC5QcDFsSFRMPXFK" + "ZUVqJGQqMTQhTShZQyM4MTNAIV1oPHUnVjRccnFTaVt1a0JRdFZPRTRrTSlnSCRhbWReO1wnbG1QOCUkNT9tQCtkMGRYcWQxPW85" + "SigrOSVhT1VsKC5fbSUvSF4wPUY3bT5IdCcsMT9RLjxMTFZqaUtDaHFpRzQjR1pHYUJoL0MhP2o9ITFkbypgQmpBRmRKVm1EJjY7" + "KGlXXlw3YTE+QUFDa1lib0YvLzdeSUFbNTlJJF0xJ291bTg3UFZNIWxrKS9fS2g5PWRGS14mZGtzQmxaSTwsOjNxViReY0Znbmp0" + "TGBBU2BBQlZtY2E5T0VnQlQtb0RjOEBXLmYjV2RBX0clQT01KDxqa3BJMUlrUSZjRWZCdUFWcmI6OTsyXEkkKVtqcGtKSXBLQUpK" + "S1NoVXJbMk1iVT5ZWmBqbzQwRyVxUFUrMmcscy06TitXU1E6cm5eVjlZLV01T1U4cWZOcltPKmNFQFxPUWVtTVQtckpeZChoSmJS" + "aFAiVTQ6QilqdWJdREtXb3QxYkVhPkJCUi0qUyRHOG5VLT5FaiJdU1xNYFRXRSpQX0QtSmNdRSdLbjNLKScmVFkoWkA1SkdAVkZi" + "XGA9ZSg9QzpZXGYnL3J1OERfa0tYLzxVV102JmlcJ2wsVDVMai1jSj5fciI/ZWs4aDVEITBEcj5eOnFSSkVHNkxTZU8oXzVDR2th" + "MVdUWGU6bHAlOnQkaEhPWEttJCJGc0koRVMiPVdhPi9JZkFWZThHNjtLVXE2az9Yby5OMUxTSDFpclU/aCFGWENgKilycSNlX1t0" + "aHRIInFUT1xMYV5KSmVeJyNjKVJLPTNrNlVHNCpNXmAuayc8S15hRmhgbiltcS5tKCQsVmtCRUdZIkQ4TDMpYEBYOSUpP3Q7aDhF" + "b0dZSGsvSW9aNGcndFRSN1shTmU4LSkiajBjQCZhSyw7YGRWJzBONT1wXEZUJlI9MDNjODYhRDFNcTBhPWBnY11xTElka0hWISMk" + "PUAwVVlIQnI9QmBIbVQpMUomVm9xRWhhJVUqVktZdGhgSFhFbS1uWVY/WHBEcydNJmwxbj5RTD1sTC0ib24kV1k3JzVMMFwkVkdq" + "MnR0U0RRS1VqXTdhLUZOVCwlY3RTPiYrWkdkRkkqUG1UYmA/dCpLMVlEamopMm1XYisxKF5LLEIjU1A5JHQvaD1MV3BSbHQlT1k7" + "JCErPDcvMDdpLk4lXDxJMy5Ba1lwajFuMFlTTFRrPVQwZ05iVkVlUSshSD0hZE9mWWkxLVZOP3MnLTxXPCpVSHM1VHVCXiRTPD1Q" + "aCk/MWBKP0lYcW5IWEpiNnA9UkZZXWdadG5rcFFBOlcuYVByXmlxQzdBSlVVRVguU2FOVzktSFQhRWllOE9ZMTVhVGFdcGRwNUpu" + "RkBjSy9VWzsqUj9UKzczUHEuLT5RPkVjcy5CLldKYD1gPExpT2RGXT1rc3FQVixMXjE+OyYyRU0iZ1lZOGFgMDdadWVqLXNkSDAy" + "UyhEXWImaUlaRCsuYV9APXQ2LzZnL084N2JTcVY6J0I6Omlba2sxUz8sZCQtVjVpV1o1V1YwdUBCSVI3YFsjU2pCWCI2RHAwVUhr" + "ciZnY0xJJy07LGZlZ2VQKkVIQVBWRGQqb0okIzs1Yj1sKWJdUClqcz9TNydYPlBHUEJdWyJJPF1MaUs9NjdtYGBZQz5fYHFTMipV" + "R0UiIzsmSy1MaTZUa0ouX1ljUmkiMktxKlpVKTIycTkrZyJUZSMmJDlrPkYtJkBzU2JMTFhmb1pJS1hzJE1bJDxWPVtgKVFray9d" + "JGVmTFAiK0YmYEI7aDdbUWw2TyosYzFKWFBjcF5hWkowSThpWio3bz1EckYmP2cjVyo3Tyc9bUYmXT5OKF5dOTZNSTVmMzJYXTBs" + "R0huTkUpTzhMdEJKT0ImIkgtcWFWIiI/Q145azNIW0FSQFtbUygoTzNOZTkvWTlNOlskJDtMWjdgYVVANVA5PjwjYlw9aXAwNzZy" + "VWhJciowXDZYIi0zJ1hxZHRha29NMig3dUdWMz1XI0pTUUI4Lmg9Lj1sZiw+T1lMRW8nL3JsVVpUXD8nVDwvZmwnRlE0QWolImo3" + "dGFrNT89Oy1tUXAvWnBSZF4wWjtFYVhySyhXMEhxQFBvYTcpMk0rTSlqMGg8OEhPVCsvI0BdWkNaaztgODUkTjQyMiRPXTdRU2Q1" + "M3B0ME5QVC4pSFcwIlFrZV5UOitMbDEtWTU5KCh0YTQwKVk8NmNkP0FYXFVJPF87V0Q9KTQvZGVuIjhKXERfbERvVSknNGd1cFpC" + "QTVbWTtdWnVPUSYpJ1o+Vj1cUzZgKVJCJkJIb19WK1FVRmBxXW49QiR1ajNhIiE2YVkkVjtOMSVUZD9kZE1CXDglKGpOYGBwLiFa" + "ZE5zVEAjbjFRYTMrJGZpISJtL1QlLU5LIWtwSWNQZm1YQE9lO3JuMXIzVEElJ2I/M1BIXC1cW0ZWNjJzdDFSa29bc2tIU0g2bSlf" + "Oi9lbCtAPWdLO0lrSmo6bl8wPWQqOypjJUdMRk1HKk1VRFBLajhTOzotUGJnOTVmJU5YI0UxdChOTjlYU1JvOUMlLj9nQy0oOylz" + "RDQicjt+PmVuZHN0cmVhbQplbmRvYmoKNTMgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBd" + "IC9MZW5ndGggMjM4NAo+PgpzdHJlYW0KR2F1SExmbCNpaSZxMExVZTVQOUVhO2QqXjooUlFiQiZYXUtaVWhnRyJtMlhtZDhISGwn" + "VHRWNkpVSUFZZVAvWiNbcUhEbDBQJCM3RzFXXm47XT5uTnBfMmZpPENxOWhUZjtFQyQnLUZiLFFdP2RhWjVuZXBBV2s1bU5kMClG" + "ZVdkMG5cWmMzSHVmLzcnNEZSMCZCJklSO0VhMVBVLHRPMVNLcG5BUWtEPyI+WC0zLC0xMV5VZ1Q0RnRTbFBBZVklVV9qL1RqX0xd" + "JExvNj9VViMhRTI5UlFGPVY5QGpmSWIvSXFXamlQRmwiTzVYNWwsTlo2IjtbWGREYShNITt1YFlXbUpGMWw3a2YxQUNOImktVDMh" + "bCs1cSJNUDAqbGhgai9HLlVnbTBaUm5vVW5PLE84UldhMzVYPFA+WGU+NDwxLztNQWp1UWddUyxrbC4lXDIxMGE7OWstS0o7bkVR" + "XD91JTczV2NRcVo5XiJjJ0omNywycjxaa0o5VHNtPiltLGRmX1IpJyRoKT4qTiJuY2dZPSpJIUw6SV9PVXJQQ09KMic2PFMoQkU8" + "Sy5wRVtFTWojWVsiLjcoR2heNUFSN3NOQUxrNWQ0Y1cwWz5JWjNvN21xNmIiUV0mYCZqPS9Kb1k6VDZDQixvKTQ+LiRET1IlJmlQ" + "M3VqPFZlSzJSUlYkPDNGLGVAJGI4VnE7LTxKXXNSRVZwNFwlNUJGWGc1TjhOQzMvOjFUN1tEL1tnJzRlWk1uKSl0YVJWRDB0WVQo" + "P1RqdSsvYC5XI3NRTEhgXjNeL1YkYTIwKCZbKC8qVyFbQkIzP3M+PG0vQEkkM0tqWlU3J1wsSGloI2RBYWNVIUBnUj1ETilkJGgs" + "ayFCZmNuTmNHJ1B0Uj42QnFRS2MlQzskaFVqaj09UiM6XT1jNlo6QVlYPWBPVGU+NVxZJ20wYUFjM2pTVE9rZkVEXGJCZUErLU9K" + "Xi1ALiw9PFA5bTllVEktPVkwWElHNFBvYTlJMWI/cjFTKXJnJyFoK2AjbTZrbTUmJTtXW1UiWyRDJDc8YCQvbE8sVS4mNCIxaj9Z" + "Rzk8KTdgKkVVU0I9ODFRYEtDdD1pMlxHVlUsZHQ2dC5aJyNdIlw9XSpRUj1pRV1DaV9xLmIiJHFTaExSQiVjLE00cFMuTjZlTWNR" + "Iyt1Lio3OyhoUipGIjczLFBAVmk/UFdJR04+Ol9eMVwuSyhzQ0tPJTZxMzgtbGVvZyNwVD0yUlA5V3U2MFxnKlZjJmsjaW1kOUxh" + "Q2s6W0Y4USRwI1VzVDByaG07czFKIU9hUkFwTVZgVV8kRUE5NjRxM2pwWiNRXGI4PDNOU1pmVjJzIW4hXFsxKjUnJzpYYnAkYT5H" + "RDtyOjxiMSohb3U6VWNtXStUNClbJl0wJVctYCMxUUtRO15GYjlJWTJkTz0lMEBiMGEqRlAwKWpxRVJSRVRkX2lBX2Q3W0IvM3Re" + "MnBPOSptJTkjUVZDP0BIMFxFXT1BIzFULTpWTl06bnUvSipqPCIuQVdwRVk1Wmc7cWxEalhpUFJFK0YkNnJiakhLNHVzXmNsXERi" + "bjQ2dEprYGBgJ0lYKTJAbSJgMDApQmhfLyM8RWcqRWddXFBoI25yQytWU01NRCRHYGdTUytaQz90OyFVVlFGWjxBbkt1biJQZjJe" + "NWIrZGxfdWRhN25vOixaWjlCcWxhTmBERTw5ZSxUa2U9JTpiPCFDNiE+OFUncnE0UVolR00zJyJpJTxYJltGWjE6PFlrYzJtKTho" + "Vl5HOUZMRDpDa2B0cG0sZDQhdSttMHFCIl9jbWNMazdzRy91RWY2ckU9P18nSmUwKDwqWFIyWnA+ZUhNZzlxVlVBcSFqVmVLPkMp" + "YzM+UGMqPyY3M0FQNTFrZlMocmBkOSQuP1dKYVREPk8pQEVOZE5VLiUwNWhJYitvQzUlbUsyZERwWjxuZk9AImdSXCIiIXJDUCJJ" + "KllBQjM3O1wwOiVAPzheaDNtUGkyRW0pTWRjciRUUytbSFNmUUpMM2h1IzVwS1ZkRCJgL1RwZCE9cj5cPGlfSyhRJztOLFIvInFo" + "NW47ZFtPTSIyOFMoaDojZE5EUkc/ZGEvYS47WTYlSiZcbF9aQHQ1QzdjSitaKV8sUklWL3JhZnVJNFNPKEdsXS1XLy9uVW8sKEs/" + "KWAqJWlWYiorQDdfWmk5K3IyTjZJXF1qPmJTJmBNLmtWRTZwJFNNcVIoQDsvKW9lN08xKjVTXiMvOGgybVpWW0M/RDpSX1ZOJSVR" + "KTtUOUE6I2lvRW8ycig8UXVEO2JRSSg5a3BXU1UpdTU5NCZ0NFQnMF90LC1CU0NbMlhhNTc0YTk9M0BYPltDTjBqRTQlUzNFLkpq" + "ck9fZCNIU0pRZ1o8azhkNldzb0ROImtMMlEjKmojKFVXYClhPEZfbkZOOVc4RElrKitgK2VHTyk1bEsrZ2JFZ0NdIW90bS5NRGcy" + "c0cmTm1uayxcYiIoLHFMTiUzR19dJVBHZS82W0wxUWdWMEgzUydKXihlYE1MR1g9SzNSPUBVYFFNRVFgMWBBUC49NnEwYjxjOkhA" + "UkQ3LDVPNms+Iy5NU0olKHNyOi48KTJQLTY8UHBMI0xdWWMjbVMmUSZTTiJOSUQpI2hxUUU7NDxGJjQ4JmJhSFkrSG9tNUNkb0Fe" + "RF4ycmxzI1heRlMoTmoqdWtWVnFSP3RnLjElcW0sPEk/JmM6azpsWWpoJSVAQ2kxPFlAKzpxZjZUYD9IKyEnPGY7V2pSO0dJXVQ4" + "P18rMXFERmhVUi9vPCliaDJdSWxoZEI0U0UmSnU9WSFNQiRfPFs4O19zU0Ukcl1WRjJgNlldcUBFQVY0Ql4vL1YuamFQUmU/b21n" + "bHRkTV8hYWlGQSROaiVHQUdtZkg/QVonVVBGOENXWFRQWDQ9cE80XGRlSj1SVW8uUVNUOVNoR0piKl1PN2hHOTVDZylyamJgREJK" + "ZyFgIVVgaypTQVU2Tm1lMGVuaGozLXVmbSpjLGRIOk88Y1VRPicvbm9SIjFfVXVTMTRNKlRLRkUnPyoiLXEuQjBBXiVXXi1BSWNa" + "Y1ZJYF9yTGRNLWQ0M2hwJiZzVz47T09aNUZsKGdDP2YsLC9wNDRtUjwsYmVocVpCSkNAVSdRP2QkQFFiT05YOF9xL21MY1clOkdJ" + "aiRbZilafj5lbmRzdHJlYW0KZW5kb2JqCjU0IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUg" + "XSAvTGVuZ3RoIDIzODEKPj4Kc3RyZWFtCkdhdUhMZ01aJUAmcTBMVWVDLWBqR1xHcWUxQytjSWA1c0ZBYmNJWWMhZUdrajk7ODZ1" + "Vz9zdVVnTEQ/SlRANk00KFdXKmoyTVBWLFUrIT1abDtaPDU7ZnArI1Q0PG9RJUZLLF1rPEN1ZlwyOmBEYTEkR2I+Z3FmcWpTK2wz" + "UVdYOUw9Q0hSNG5xJlAqNGdNYD1GYjVFI2hpSStIVGteUEtFOCZoRWNcZEEtTkA7NDtiT3VSTVx0UXFMUEEvIyMzWWZoc1ByLEoz" + "JDc0cT9qZjBbKEsxTUY9KDFVZ1UsXlgoPS5dX1FuLT5UKEo7dCVFL0pLTW10KkNTY0MiczpWOE5wLldCXjtaWUdtPW91Nj4pPG9I" + "NTN1IWsjQTxnaklGJUhKbWNQOFlwMzdkKTJGZz5MLSVSI2FMJyQ4O0hqQURCWU43VXQsJUNjXDF1ISVURTpzXV4sTiJDNk8/Q1Io" + "QGBMNGNJOj40azBMOElIQkBzcyJvYlAhMzFWalNSMDZDS1FXLzNvZCM6dCQyXiRnXUc1anJIPkIvYyxZJVJMZFRwXkhPPHA7dGBp" + "aXQvSmhfOjQ7Y1pnMyxPNSxQTEs/JCFyPGVYVkExYEcuamVZcGAiREYlNFdwYSRSalY3SDkhXW9VajdwOSZvMjI6W3NmSjMoMS4z" + "JGFqTSVqSTk7QGRyPXBrJilnMyEzWmVULzQ9ZT81WTtZJENISjFLWSxIWVJXMihwbE5PJWRpI3MqRkdgKSE6KllJNGAwPmVIWilm" + "JSRCUWokKTFmJit0WTUjSmkmKDdYSEdcdV5OWVFsalxmKllvNHJcPWhdc145O2c7aWhPUzZJVFZISFhcVVs4LmZQWzRFJUczXkVn" + "TTxlYThoTCRFLDBYZCUwMUxEYlFMKTZJN2BZWipAcmQ4XVtmMm4wXkQ7aDFRWT1GZiJdOFEzOFJYOF5pcXI/a29iT09lKlFUK0xO" + "Jyo4R2csP0ozdCdOdEcwSildXXUzRig2I0otaGAvP25DXUJrSjBzQSJ0bFhhUEwsPl4mWFo6STs5alozYW1pJmk3aUpxUyYtVmdc" + "RWBrIkZoQlFUYTMtW0dNZlc+T0NBS3FgbTJMRjNgYk8kI3FmOzteZmwtcC5lbm5kJFVLJDM8MixkIk9GPks0bmMkbEhZPiY9MXRR" + "TjlUdUpRYE1CNlBXWV1naj5ZV0kwajkrSlJIV0c3W0UzQzZcKlpHUSVVTl8zMUZyZVUsWj4vWVskaSQlcU9UVSgkVVcrczdQPSxY" + "Lk1fUklOMmd1SHFHPkRoOV1gQCUzblJcLTNIZWthaCNMKmxGaHJLa0I+ZyQ+J2J1blJYbDRxKE0yO0QkV1tgb2ZlXSVrdVdMOzJb" + "aSJwV0FaQUw0YUcmUGJFRDRQb1wpNjEuTSg2VDhpTWZja0NLPDVCKU9kbyJXZFwraztTMksvZ0JPcik4YVtGNm04Q0Q1XjpmZU5Q" + "MmxsMj5iYUkhK0lEWXBhW2lAVzpQOEtEJVowTVIsQk1FQSxjWFguTS88YE91Z1RhRl0lQmFzI2hkbmVGTkshUyU9I248Tjk/T2cw" + "RWwqS2YkY3R1OF1NJCJYZl1eJysuLE5Jbjs0IkFXcmdJYXRBPmhhMzwmTGtIUz1dR1llOiopbmhWLUNiW2ZvMTMzci1MPElOMEJL" + "XjpVUSE5c2MmRjdBNSNxZygwRC1mUVppcDZLcW9qRTI5NihvSEw9UjlQW2UxOVdIN148IkcyKyxMdDAmZi51TjExYk1faFMrWzZE" + "NVFPOnJILW11SVMwTSVdLGkoOyEsXj4+JUJhREljNWFNQVZYKnJsQTAwKXBNOXNnSmQwMHJCYVspaVBSL0pbIScxYC0tNWxRYy11" + "SGRnNTciIls/bEdeYTc+Q29bZWU9RUhoKlk2NElBLC81cEojQkY7ZW0nQ1FgJW8nWVgsS01XR0VfKGgyL1tYLCM3cV0zV2IoMUhW" + "b2lWWyI3RCEuOWFRRypRLS5QaS5RITBTJHFYQDIvS1A6OnRmPm5BUSJvWVVQPXIwUCNDUS1BMy4hZzEqLzYqMjVbVjBgJTNnY0RJ" + "NmdLXClNKWpJLVwqPC40Kkw4Q2Q7UklEJ0U4MHFbZl1cU09xTG9nXV4qUi8qWW4hSTtBcFhnKD10TjljUzhbTGdPLmIxb0VKaVtF" + "IjY9ZVlcUUVzXUNPdVQmIjk/bTcjIlMvK1JHKkdDTixnNTtlZmVWIUxKTWdTKydYNV4zNnRLcjc2PWpBXXR1VzI9aDo+U1E6W1gy" + "UTBNaylxImUzTjJlTiM2PjA/SGtjXV9YTF5QRCZIN1JgL0tDMFo8J1ciRWBxRmJWYD1XYzhhKVQ/byhbLkZYTCJXaU0iQC9maztO" + "XlgkKzsuUCFrbGdcS3QuN1FIPiZWVVk6YVtQVyZaJT5XYEM5WChzTTYhI2s8OCtWMV1qVyRFITwwVkNEImYxbT5nKD9sRE1LUEBE" + "ISdgRFxLXEZTaW9rVi1WWjBgL2IvQy1qPHAmX0ZjJFQ3cmRbJCxhYCFRVS1HPTZZbzRubGQtL1VTYXBwQ28sXTRDUi5JIy8uQldQ" + "ZGBiZy0/NiFZPENRYTR1XC5jYl9JYFBsPSQ2UFl0LExKQDZbRydnWVIxOkxQRFRWSkAyPS9HXlZgZzNeTTJpazpJVipvQTBsQHJu" + "JjE5OGZfWWdqaShoMiUnbkdzPmlBKmMmSFtKMl06NWlSZW9bVXJNXWNbbUQrXThMS1pCaDZUNDRXPycuMXNGPEc9Pk1vRSdYZD9h" + "cHNlME9DOjZrbkMuJE9sJmFyOU1uI0Bzc0FiNTI7PGxKU0ZPQjFOcTgrcnRFYiMjOCovXDUodUFedG0hU1ZNWGtFOEdjaEltMS0t" + "bUc8PitFXF0yQkI3YC1VSmZZPTgzY0BWZUJUVEE9WytdOCgjLSpGIUNUYlZaP29HbDYzZTUxU25jcjhbWUFjNzBkIk5aRDpoMD1T" + "REcjMCNqQyZBc0ZGaUZaWj0+bDRYUUs3TipjUWNJcS8tb0FBb2dOI05QXVBMVStac0BTTEcxTkFFTlxdXCMsblVtN2Escl9SM2oy" + "ZTlqaEJfKkhtOGs8YiheSSdbTWFkX09ESTQ1KlxZU2ooJERIUic8Oj9EajljO0dcOShYLSZFaEZlTSclQFtITE9fdDBDbVA8VCg8" + "RzE5Q34+ZW5kc3RyZWFtCmVuZG9iago1NSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0g" + "L0xlbmd0aCAyNDA0Cj4+CnN0cmVhbQpHYXVITEJsPjFlJyloNiomYzYtbjgiT2JXI0xbQEBdMDR1V08ncklPWC1HNXEma0YuRU1s" + "cmhnP0huUGcoS2duR1wiVyZLYTBKQkVSMlBOPWleSDg0NzQvIWJyQiFULS9rMHNeTWFgcStVRFs0O2lSNnFZL2s3OXI6Pi4/RUl1" + "Ik5KSTtfKjorOFFIYjoxUlI4NV9lUy9WQUUpYWs2WTIkXSZzcCgoWVNuRFZJdThrS04xdDlna1xRPE1RVU1LTzJadUdgRkU0VUZC" + "cDg6OGI8NmJWLWInK0FCVk9zJWpFZjE3PUlrKC0mbUBfZmluTV81O1olZUUtO0R0KXIocWZta2hccjhEQ05NWGdwbzMiaGtAbSxN" + "MGRRWStiL2AwJjpxOCFPZGNJbHEtQF8kQjMnNDZWPklBL100dD1CKElYS2lQbVgtVmk+OixHJipVIiJtcylfIW8jKkMxOUFqLlsh" + "RWZfLCNYUGMnbD5EbiliZHEiPkk3R0lbZ148ZEQ3SFA3YC1NUENHJC9XUlFIKT4ibiciNjVfaChEViNab21sNkMvKzAlIjVYPzNx" + "bFlkQlY/SSNcVnQnKGRNUTo+J2hxK0NuPDs2bEFrU1BKJyI9OjEkQmFmYDssaUZRNEhsU0g9XkludTtJQU8yNSRsQTxoXGVNOz8z" + "XUxQRFpkI0snSlhdQi1vIzNdKE87UUZjZFRKLDJGcGtrWi0jXUc3IkFMK1s/ciE9Xz1sXmlfRVxmRT9BS0phWkUwczVPWmEkaS5z" + "OzU6O0UwRlxfQj5uLFYuLjU2J0tlXz9RXFpIWF5lSiZUSz8jZ1huLy5KV1I4RjYtTFM9KltpKDBYPDAiNFBxKVBsUTJmT1MsOiNy" + "THFtVy42V1BfP11FSjtqZWtQWHFgSUBuQElncm9DJEpVTE1tbiZUQ1ttVmY4MW1zJl5XQVZaVig1K2xHQExNIT0wbXBRal51OUNY" + "XFMpPGc+KEBzImJTRkQjL2pRSl4+QkhMb19oW21KQ2Y5cyomSzEkXmpeN2gwMmhAN2InZ2hudWpQMzpWL0d0Oms5RW1SOCFrKmJa" + "KVMjaUUuRkxhcT09cVo4bWs/ZWhNX0phWURgLzJlIzdbWHFsOyZEcWZIN2RudUotXTBKOTMyZnIrV1RvI0FsR1hPVTk5MyV0RUdw" + "X1xrMlBbNjRRNipkPV0oQzYmLipFRGtfQCV1OyVWREtpREpLbG03NiYwJ2srXkVAQHFfJDZSVmZ0KSErQihbNVg0aj0rX2daIU01" + "XzsuZTg9ITZGZ0YiUUlrPE5Fb2FJTD0kW1xNMEclJiFlWWcnVkdmUloxcmZbYUItJk9GMmtpPCsvMHAwOTlGViJxanJaIystXE89" + "NEtJUGMvVDw0TzZtVzhqWz1zLGBMNkdJUlJwKF44ZS5gQmlbZC1EIiVhJypmNF0qP1lZOyxaRHNnYDw5Lz1eMG1USWJBUUcnIyJM" + "bz9YS0FsaD9NZ05PJy5DJjVnYDwvKi1KOjQoKyckTSUrI1tnc1NiWVg9LE4mQTo5LT82LlBtMERzZisqcERPOUZLZ0A9UEoqUVRi" + "aV44ZWQkdEBSZFRLLUlGaCJxNDduJiovR2kkcGhgbU88TkwwZldyQkpXM0RaakRjRCsjSi1rPS1EOS1LYmV1NCpWTUhIMENsXz1o" + "XiRtU0JZNmctYSllW2xkPnJvYkVjWiw6Q2RgP0lnaT06bSJJS15rdV1MSCYqaFQ5YUtyUCkxdTIrdVtvPS45WkFzLk8+RmolJTgz" + "QkQsXE0hYnQlQVZBUjFcQ09dUTg7XmUmbV1uP15eJzs2N1kqSkdvRG47QXE7a1gqa2tDQDJAY0FaKmo+IVxZayFEcEpVUDRgOS5O" + "P2J0MlsqKmQpNFU8RzxCXEwoZFtmYjZGWCcxMm5tVygqS2BDL2pAYEE1ODVqcm9jM2Z1VSskQF8oJzlyOHI5b3RmRi9EL0tnPClZ" + "MWEzXls4KSYlXGl0XGxmcixZRToyYWJHWkhCQzNiTFwyRnVtcUpoVFVqYFpbWkVAaFhqOihHQ0E+SXJuPXVdXzs0NU1ybWU1S14j" + "PSsrclxfOXNVP2F1SW9eTS4/cFRaW0Q7Py1ALUxWKlBJMm1wST4lPT1eI2wxV19ZcyxJJDFLWnAqNTJeNjttaUlbXFAtND5ySVAu" + "LDw3RylsUF1jWG1PXTJWOC8rPj8/KnRWKDc1WlhkXD5GVnAtTERKKEoxRTlfLmlSNXVhJmU1SlIyLXA6bjQkNUoobiJFVzY7K21W" + "RjxOQy0tMXIxZS0hJ2dMSVo0TWlrSDREPT1hWmBoOlgvW2EuIkw/TytePmRxJi5OcEBBKzNaJDU0LFlJO15pImElYTAmN0xUWTUu" + "bllkT1FoIVc+V01QVjpGO0wwQmchOFNUcFNdTWNvWHBJK2NyOllJVjVqOFA1Zm5kSzFCTUk1UDokak9RNCc7SlhWZ2NDaEYmXmpK" + "LjhDTSFvKVNqKj1xW0NMVipkbSNRZlE9NiRAL0UwLEdyaixJJXVFUEY9RzIwPzUlcjQ8Z0wlbkBKVWd0bDNQJSsyPTxBX1YvVWVG" + "RSNucTAka1clLCxVQ1VPZ1huRHJpN2QjQkhnIzNXXS05ayEwQzUtdENxVzRDaG4vZkpwcVg7JGVwdW9XW2tOST9ecE9aZTY4UUst" + "dDJWPmsxa0U0SDdeXllOKi9CSEo4SklHbzc6WFVaLHArRi80TiMvJD5YQ2hjRjg6ZXFkJSRmPERzMEV1aSFeYC1gYT9RXDdQciZt" + "WkQrRCJadVlXUjw3bGAjMS4rXHVJUUtTV1FJL0JTbS9xRDIqTTc8K2RiJT9INzM5Ojc5OWZQdVdBR1YoRDchPlAxW3VsJ2U0MENZ" + "QVJGOSdVOyYtLUFpIjQ0LEstQk8ucSdITFppWkpDWVVxLVFKWk5WWnNoOTQsOWhLMXEzUk9rQCtqaiNsUC5zNUljPTM3JjJvXTst" + "TXBXNClDIyUsWXFLVDs2SS1AVi0qKi41Vj47M000NnQmKC8qOyFfLCZjbiczU15GRjc9aDxGZGMrQlRlL1hAL18/JCglUyJiXE1W" + "R0heRzJjQmtXWFprMi5iMmoiKypuRTdeK1ZWKD9kaT9TQl1HaEhZcUdhKlgkWkFwOy9kcEAjOSQscygmSnJePUlsYDlnRHQ/a25N" + "XSpORCFBMDRhRylMc0ZKUC0jIjNhUy4yWn4+ZW5kc3RyZWFtCmVuZG9iago1NiAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVE" + "ZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyMDA5Cj4+CnN0cmVhbQpHYXVgVGJBdT8sJkE3PFprKXBGTGNrJHQyYUhfQ0tg" + "OmNLOy4yRkVdPydhT1k+aUokUF5mamM9NSFEKztPPFBeRU4uWl9IYkNVIU4wZzJfMypYUWxXOlk7Oz9QM0NfUmNKSyFCKlxIZU4i" + "QVY0PzlEWCdWcD1KIWUsaUshLScrT1tWNUUoY0gtY10iRyZdV2w3NjBzPVQyJlVtMCR1WlopLU9DRz5WU2lvYWYyKHFmUCVJZSQ7" + "aVJZSTxGcl9CQyFmJzA5TGtHSDBKMV0wNyVNJE04NktlKC1ndFguZUJSQ3IvW2klXU0vPT1QI2JvN1dfcTcxMm5FXWJGKXU+XDc1" + "Mmk9I0hJOixhU1EqTykhNSoiZ24vSk4laS88K0xJbE4oIXBMaSMkanVBP2syIlZEMS4xQ2tDI2FkWC0vKlErLCkoMmRXRXVmMClj" + "NE47cCVcMjEwYTs5ay1LV3NyMGIhTUUiIWpqMVtJaiE2clliY1tQT2A6Nj5vOG9cMSdEaUcuKjNlK1o3KiVpN21iQWs+LEVTJDlg" + "QU1ccixUcWssLTRzLUNaV2UkXmYnJiZmL29RWk0+ZnUyXFFFJzREOjlzbW5DVlowb21SbCRvPlovMUxbNEcnTDVFLmJvVm5tZWBS" + "XGQrOl0jayM7XylBVUxdK0clVkUmKXFxT3B0cT5pbi4uOylIOF5BXWVgWz5sNEhrS0dcWC9jWT8iQXFmLnVmNUkzMydjVWY1KzIx" + "NlwyPl5tVi9CTVIxXEhJPVVNMVJeTURCS1gvWi0rNmQ8V2hBQ1ZZaUJvXyldQTdTN2UjZEpkWzssOyZmOkJWcEpNM09sWGtuNFpe" + "OXN0QUVbPFkzVyZxQmhEOmJkKSksMmJFNkwwRk1GT0w/cCw9dCFeIlMpMmk6J1pNSElkYj5RSF1OZ3NSKzskaV0yRm8vW101Ul0q" + "KzdLay84MF90ZFJib2dbP1lOJWpfaDEtLlBZOSErMlJuPmBcOi5gMEtwO1FEX01CQk9IM2k8NXBBTjtvTlkpM0hYIUlXSDRLI2Qh" + "PjhubUwjYXIpKWQxPmtWLyJZVk5QKi9DMFVPOmBsZDJLaGwqcyUrNCc+cUtfUnRpSiVuRW1LZm8yK2FPZEdiV2YvZ3RCTlI5WGtD" + "Vyopck8+K0sxcCddU0EvbGFYKGM0alpcTkVNXiQyREw2JWh0cEk7ZW5HUDBGR0ltSF1tWXE+WG10KjNiWiZ0LyVjIUpEX2UsRCxY" + "QT0qOG1BaUM4NEhkJ15FdVZ1aTo/QVUjTE1CdU0rZ2xpV2I/RUxRUWVFPT5dZUdrTyskUmdvUEkqMXEzSGMpKXE+bTAyVzFSaTtc" + "clEqZm9GJU0qSDBZUmBqIjNDZTZpTUxtMVAsRWZiZms1WTdxOVU9TEFjTTUyJ2wvbUwsdGBQbz1TKmE+IztySVFbKjVgcHVIXTYm" + "WlkyVm0zLygoPmZRaSk9dVJiLUJsS0Ita0I8L1hrP0QqN0QmWnFWRTdNI1NwPTBGVUppJXBSM2RaWGxFWERlVT0uaSxEXHVcV0ZU" + "PDc7cSJQRCdLbjg8cEckQS4+LWchIzo4NU4ubFhhVUI7KzNGRzxVPSdZYTUjP2g5bGRANUViXiNrISlDXEJlRTJmZGBxY0NwO09H" + "NmlUPGgyT0E3WDklZWZXTil1JVhxUDo3Y28jLEAjXSFYU1lqXVdHbHJoTipWajVkN1x1dHMnNUxcbSFccFtANFdtbSQxcEddSDtF" + "cWh1JVtXM21mO2EsT2okS2VeXCJNUmhRM2hfJycjIU5mZUs8WFMza1xEb01MOmlBTWdeUiciSTc1OmxMM3FRYkNQWlEmOGQkPj5g" + "Tkg6ZDNPNkk3LTo9a2hdU3BqTVNPaTphW249MmRoc2d1YStCczlMMnIpNV1CZExuKD5cSCNkR3RoWDlfIlo8N2A4OjBEUC9gQjVp" + "bFUuTVtEa2JCJmw8WDRTTU8yUVtOJ1VwNko0WD9OYz9BJlNwJzUyNUM2MEk9bTEsNFVZMURnO11pPkFZOi5jUD1LRyJjNVtWR184" + "azwnWV9jLiZHbkI8KSxAXXJoMGh1T3JWPCc/bWAubVRxSCgpXzJpWkdUZEA0ajJ1RjpbdC91Y3A8PC1WXDFNPWZyVlQ9PzpQRUE0" + "YTw9OE90IXRyayVdMiJYTFw2WUFlIWgpQSNAL1UwZGwzRXJecStUPF5KQzNyQEpnUD9nIjxTTzA3T20oImxKTDdsMCNkKixFZXQu" + "ZykiJjJiSkteODFwQyomW19gKjMpKEApIiRUOFNbPUpCcm1DOyQ5ISxeSWxyMz07ZF1mIjRDRVM4Si0wWzw+UEVKKjM7bD84K1Fv" + "XHRdQWlxNEdxKE5xakRnL3RaV0wxbyFEKTtdJ10nQF0ka2c6JEghXEEqIzpbc0gwPVFkOl1eLyIwLV9nLVMsMVBdYFpyWVNTdHBf" + "VyVUPSVhLHVYYTlyaVQvR1NbVkczS2puSSVjalBLMTJucyQ1aGBnKzI0XHA9dTwwJ10sb2hQQVxVJC0/XUJSWi0+SkYtYSJAIXVh" + "NG1lNFtRalVwWiJiUjRcNTxmTlhXXj1fR2ZdYFlQQlgtSDdZRmo9Jz1HYC9uVi4sKFdPSiZqNiViKStVLjBCQi09L2VyIXJAJVJu" + "Jm8uaWBdMWJnO1JQWG9hZUgrayE6J1kyajh+PmVuZHN0cmVhbQplbmRvYmoKNTcgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1" + "RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjA4NAo+PgpzdHJlYW0KR2F1SEw+QWtdRSdSbkIzMyVuUiI8UyJFPHBJSi5N" + "W1JpaFEtbFleWDhrPjR1I240XVtscylHQ2VLPFtpam9Sb2UvUW9aQiFiNlREbihiWmYiRT04UGcjaklYXEVMZm9QbE11JHFab04k" + "M2NwajFmZmYxWDwzNGBaaSVWTClCOjw4X1Y/VF84VWJGPy1cbylOKkpTN0ZqNnVmZjMxIyZxLyJaQTpWZixRbjFKRC1QZGdyUCxG" + "KWlmOydMTWxgSDkrdSE5ZGtoOigoRWdnSFFyO2xnOiI1QDZmZlldRDZbJlVmTyteZD5jcVUhTF9wVlFkNS49YDpwXS1qI14rJFRM" + "LnNtWy8vNW8mYSpGN1M6SWJWRlxGTF9BRCNeKEpUJEM8TVBObDt1KmcoOGUuJGA0O2I9ajBVNlpgamlvMThBaDkkZmIxaFBhOVRH" + "Qm5AXCFZX0MwOl0yaGlGVyI+Yycja2VFcl1lR3BTTUk2ZGdSOFRjO0UxJSRnaS9XZFRbciYpXi1wKm1TSHRkWDMpQDcrTkNfRENM" + "S0pRMCtnPzJWK2JmMTQ/ZS5nVlwvKkt1XDE5LSg1JSxHQ2QnJkcnQm1iakVXJ0JaR2ZwXmpvK21OQGdVWjpmYFVKJyxmbyRdY0Jq" + "R11uJFlCLDUpQScxc20vWEAuNHMzKk46dVhyUzAmW3FtJyUlO2teJVtYKEFIPzo9Nz5bTjNkc0NmRC9uOiZbJUFpVCxnUy0iPXBe" + "VmVRV2cncmMtVDZhLHJSNGMlcSFNRklzQGtKSC85RXQyLCs5bFk8PVUwcEA0IWZSPD9OUkVyRSV0YWkiaSZdVlNYbGo+XmRhcDBv" + "QEtdN2YlNUVhW2QkKjg7Vk9DNlxuMzIzNWRdVWtkI0wrQTNbVUk+UUhMTVsvNz5AYzQ/JjJgTVM8ZmYjZFNqQChuXVYoOXJmUjtO" + "XT9HIm5MWFljS0xHWUU1PiRFK2xCKiQrJ2pVRV42S1NiZG1DcD5cLEpwYHVEKTtHWjpuXCxAVlRGU1poLCh0OV8+RzEqNDw3U0A4" + "XSFnRmZZSnIlPXItUVhCYXRPWV4sYlI3Ty43WzBBVTUlYnRRP01ITGkra0libFdmamNrS0UoZSRyK0IxQSxKO2pVdW9PZ0FTcy1I" + "TFY+XkwoNF9ZZDE7KTc2PmFnT0IkJSE7WV1kLztnZ0syKXIoR0tRYiJ0Lz8wYTo2XCpDckMzZzw1dUcnQzxybzNDbFBFNG46LmEr" + "PC87KmZOIkYxXCpcPDRyNSFeLypBaEwjNW5XZGgmbm5SOV9bPjAwVSZJJlVhMWokaW0sOTcsS0ZbVyZMOzNnSC9NK1RhLVJcSjNh" + "OF1uP3JTVyRjZThvQ2NtYGBrX2YmbGhbXG5IclBSX205Y2teXlonNlhxRC9EZlVvOWI7bT9SJ0UyUkRIXVdkND40aW4iWW83TyQh" + "XllgckthRCEjITMsYFVjRnRvMmskZF5wV2ptVTtjYGtgTEE6TS8jYmI9ZTBeMEJLRW5qSkBoQj1DbjxhKT1zWFNFXC9aMzhmOi0l" + "Vl5qa3UnRFBiIVsmOl04KiZyRkI3aCIqLUE9ciQ5P2gqLFFbW191X21ZRVpkO2NDNWw2TzwjVDMvJFI1VjxIQkkwRSwoZlw9UGsr" + "b283YiM4UWsvMG4lTTBmbUxAdGlST2w3c1ZePkBJW3A+Z0dAUyM3VkxmKSIqPTs0TWpRNllKPFAlL0JpMVQ5dSJRKUAuXjxrYmVa" + "ZCtXXWVnRmtCOj5KSyVHZ05jRjgwTjoqSmVYT3EqcmFEN1A6XFhBWj44XmRWKUksRV5ScGEnLHJOOkAnKXRcTzA5Yz5EOVpHJjlS" + "PWZBKFIvNzU0LUhKM1NyP2wjN3JXRlJeXnE6aUgvJklKQDJwN1hSLnBUVFhyMnFnX2NadFY7VysxYDh0QS9rXipRYFlTP0lVQCQw" + "PytrVEFzLEdlMDtYXGVpSTcrIjc6WjRva3MmQEtaSUo2XWZETD86YFZnZ1YzMDcycChYaiZtSmVHZ1FjRUAmNlZXdSwnZTlcIUlP" + "KlIzUyNMLjg0amckMFNaXWFDU3BjYGlzLjZIOy1MTDZbTSI9J09rR1xicDVqaG5FajQvblZmV1BIOUZGRDUhRzhXZU0sWSUvQmFW" + "QUwtdG1TRS9CK2Y/akRTM2UqZmRJITpcS2tvPW1YPE1IZC83VGJLKypOLl00T25IMHNhNEwnXGhYUzBUb3RoZyNfUUVLJDVvLj5b" + "ST1fM3RBWSglQUNMWSs2OUdeNVtHMzRWaEFsOltMZ2RJLSNQa1A5PyFqKGheLEw2SiNsWF4iZ19cUVFdOGdRRGEkISppRyc8bykr" + "Lzw3QzZbIm9PLz0xaChxN24kNEJGSyh1JWM6ZF8qZjhZbjwmaVliNGtrTjQ3KGAuWD1gK2gtWyE3ZGBqVU5HSnJlajVcTHIwXChI" + "bmo+aWlQLzpSUzJiWys2KWtXP1VFdFhsKVZUZlFyV19vXzZXTTcjSlA4WWsnNT5NKWlgXzdqVTwmRFlMMWxCZkM4VG5ZMktzVCw2" + "KSNVKFQsYz44WUYjRVdIZDYuNz9PXXA3XilcUWw9OlleMHVcKDVEPyRMWWslRWo7SVssNk9bdUpZTE4xaU5wWk5OaSMwJjg6P0Er" + "Nyk2QmkmS00/OFVHKz8/NWcsc28kTU9pXklUWiRLb2pbQlJPISFHPWg9Lms9VG84cmFYdTk8SlUlJThgIU84cC0wYHA0NyN1L1c5" + "MEJmPEQnYypKXlchUmJLPE0lKFRJa2QiR0Qjfj5lbmRzdHJlYW0KZW5kb2JqCjU4IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4" + "NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIzMTAKPj4Kc3RyZWFtCkdhdWBURC9cL3UnKXE8KzBxU2ZMTztbS1doOCxl" + "OHFPNitlZ3A7JG4kbGtTYWcwMFZEWXA7OTImLDUsUWZkNj0uZTg/Lz5WXkAzOjhrXFMuMVhBMD40LGVSYkFhXS9tLCRIUF5tMTUt" + "bVZyXihIY2pPUTU3R2ZjRUlRSkt0OGFSJVYoRCNETTVucDU6NVtLT2woKyYkcUBIJ2NwMiVUQl0yUzswW11KTjYrNkUpJlBJWldO" + "aighU3B1OixcITRVamFeWzohO1s1Q0hCJF5WLmtlYzlAVUwqNDxhQDpGUS0vMllBVWRlQlhzaHVmNjZWWCVEayp0ciRWbGspZ20j" + "MmI3L2tnMm5yYEhwTl8vWVhJJDE7JVk2UEgpPyxELCk/cWFnSixYWnNnRStdNSFIWERNPzVFJ3EuWi1SVEthY2AmXkZTUFxtaG1k" + "ITpAZ1Y0MzlMUGk6STZfbjBhNWQyLjpXa0U6U0pQZ2QpPl9sWVs/QVNeIl1oNUtVQCROYlcvIz43cS9xL0xkU2RrNzRiYTZdJUhn" + "QSY8QHRZRUpBOHEtWVosQ11oTiFpTDFbbkc4X2cxISlJNHQsLnBGNTQ6b1JMQ1VVVXRATjZqX0swKzpVLm1qRjs8cjtecStHRzsn" + "Kiw5QGJDNTYybWY6Jzl1VGwpZHUkWGFtWWhLYmZvclZHaWY+KlNvI2xXZzQqQzVLQTk/XSVdLldZa3VQIUpoS19yIUc4NjFVN2NR" + "KFROXXRLTmAkPy4jbFdAT2otMVdPb2lOKCw9VUsiOjtdXD9KWW9fQHIpZ2khPSxNckY4TTZTNFxTM2FMVS5uVEVCZkc5KW1YXUxE" + "XzdBblFpJVk+Om9RWCcsIlhEaXNcaTc4czkjSk5cbDIhMHA0ZkBNK0RKcUJETVUwOlQsbTg9a01tYTpfPjAxYkldUjFIMV09Nio4" + "J1ZKdTskQSlpWiM0M04jYCcwTWBlNEgmJHVyRzFUJ0lQcjsxbV9zJD03PzkmaSxJLTooLXAiLHEiS2RDVktJT149M1xrVCZtU2df" + "NGphPUd1LzZBUFxMI29WQS8uI11uZShNZTNlSSJXO1Y4Kj5tRiFtWEFgQl4oRFRjXjRxVj5MSkBTZSlzX3MlYDZzSjVLTGM0U1dM" + "VSRxKkw6PnJTWl5qcyEjK0t1dWpJSVQtKTw5ZW4zQF9TN2E+Py5gdFQvTWkpZV88UlYyL2kqNmJNNnE6Ulc3XkIxKEA7Z1JQNSRr" + "Z0lAKTROKElyWTYxMDg2QE5HKlouKDhoKUtZSD1tQGVQLmJTQF1xN21RUEtqY1dHUTFJYSNodEpsMW4hUi1LK0lqWChpT0hpXShL" + "VUY2VypYPGFtOig7bk9dUjdyNEhgIzxeS3BkMjZMYzpWXjVDY28kVlxYKHAxc15EJzskRlRqcClbWmUhKCYhV0JcTkljQmdqOUQo" + "NmIsPSNbWDQwVFU3KSQpZD8pXmBjZ0deMCpBPFkzJWZUR3BCIVE3MUU3Xm82VEdGc29xVS9nTyotLVpJbEVFTnM8VF5LLykrVEhl" + "SDRNJChUZGArRFo/WWdjZCJdU0s+VEZoJltTWkc4QFpNLCFBMk0iZThIRSZtay4jcFoiPGwtIiQiX09UPSNYI1ZPTSxXP1EtZ0w3" + "VEc8WURiaC0vS2NKQjpcSGsoNkZMZTBpZScoNHQ+bylxPEBBPFlhQExLSDRlNSdCYzFqIjRHUmRYPCdlamBPPjgoJUhAODk3WzYr" + "MTRSXyZcQ05bLWUyVzVYYG4iSkY6SD1xJD0+LzNWL2cjYTVWbSMoL0pPRSg7IzxHXj9lX0MhNSthMEZEVyUibmd1IVk1NXViWzNL" + "XVVxSCJ0Kyk0J0FGOElcNjVbYWNySlNYWSFCP0xGNSMzZ3RiaThdczxwOlswZTBYaW83QVY5OE5lXFcnTyZbaUJvQlttPzY5Sklo" + "VyZgb1gnXTpfP1lYITlcPFsxX0JrWlc8R1lZYGVdcSRiOCRCX0tVQSclZmVOV2RqKCVuI1MoXCtUKDc7cWBRU3MjaisuST9fQDwk" + "bzVebmBfN2FoN2VCPi9ecVQqcj9TTnFkdWQhU1FrKztOUTkvcSRkaUBQbiFRTSJ0UiN1QDxoTW8tUyckK0FOUjBoOyE+cihmbjUw" + "ZConb1FBR3BjZ2BoLF1Dcy9mMGomWWUwbWFJa0lzSnAsYi4nYjJmaWJRJHBoPm9yMiZfZiFPbl08Jy89VykpPixvZmhNUjk8PmE0" + "K1wsNlI2OCM5N241Y11rZ3IqSFM4Pi4zX0xfI0I6QlJrbW1rJCElbycmKXVlP1tXcHIzMWw3Xk1cNnI/bUU4bzAnQUAtRiFkSipZ" + "KENdQ1gsQloyJyNvQlQmW19wZE9ERm5LKiQrKV5LQSZLVl0sWVsxLFM8Pz5hKmp0T3RiMVBwSTMyV0QyJUpYLjsrUWttaihWKDso" + "LWxCUTA8a1Nibi8tPzNtV1djbCc/JjpeY0gqKE1rSk5Pc1UrXCIiZ21bYk8wMTI7WmpTJFM5LDZqQmFeUEhaS1M6RW1XbXFdQSRB" + "KSslOkNfcm9WWm85XyRtOW1tIk4mczM7WjQzLDJDdWEzIVM5UGs3XjtBLTFwPGxeLllaX1lrVXBAcFRFQW5QZVZGImg4Y1xDdUp0" + "Tm9HKWU5ZzdcN2xKJCdTMFZAN1dNcidLbF9yT05lMlY+RWolL3JZMFUobCozZnBRLjpcR0xVaFw5O01SWyg+OS9aaEEiXkJbInI9" + "ZEsjXS4pJl4yKUxOInRHXyQ9TCFFRC5DcydJPmBQMFtLYywvY286YDYjayljYkUtS2tgNkI+XyQib0BESWchPDFOcXBCdS1RZyFa" + "JGtDaHVJKzspLGZFUXVqWDwiPXVQLUs+VE4rK0Axc18uZ2A8YixDbGhcU2VebTo6VClpJVVLTy1KJCYmRGpfOTQ3LispdDg4JSpo" + "MzxGb1Y2XSZ1UGlaZmQjX2BaY0I5W1FpPDhvLlpXJjNaTVpYUnElSyNqW2BvI2UlJXJjYFVVLkpWRCU5I3MoLUw0bjomNTJwZEMs" + "NnBcWGttX2Z0PVs3I2EhKHEmKUZZcV1FJT9dMGx+PmVuZHN0cmVhbQplbmRvYmoKNTkgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJ" + "STg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTg0OQo+PgpzdHJlYW0KR2F1SEtnTVliOCY6TzpTYllvWiRuc1czKER0" + "XVpBQmopbE0pWEY1TT9BOTRJWGB1Rz5ORjxxT2hxPG91MGhFPVkwRi5jRltHJ2A2MU0+azovLWg3OFw5WnE0ISZsRjxJKjcqPFle" + "LTolUiIzXzZHZEJJLnFvbyMla1Q8XDxcVCZDPDslYSZKSyUvc2wkcXVLMCRXSDh0SDMmNS4lZy8sTk0nIytFTCEwcCZIPjxcQiVs" + "aVhAS19LYyovWzBxL3BYSCxCaFEnUUkhKyxhMjFWYVJmXWMtQVBDWSFbUjNOVnFZcUdtITRaQFJmRWsoUmUvaFZjcV5PKkMoJGdq" + "UHVkXj84ITZDS1xnPzguYVdXRTtHVlonK28wYVQ3OHBJRE5BSCcxWmdaVj1XNyxDPCJLRF4iSy0qc0BqVG5OLEp1aF0xbHFHYjMl" + "Il8pPUtwRz0rUS8yK1MvWl9BWWYkbGFuOk1CXklvPDUrQDdxK0IsMGtlXXBJUVIwYCppaW4oNCteQkdjM1BZZzNGRz5qLm81MWRW" + "JVhbTSNhRWYtNHJmT01gJFEqWmZxTlwrMURddV0mKixuVCE3KGdPTEkzLl8jNStBI2otXjQhSy5raV5dQGsySl1tVjE6a2VeLyFN" + "Z2dfIjdmMmZYWFhYS1ViSEQqOlxkJ1FTYGNROkBwRltuUlNbITFNJyVEOFNKSzVUV11VUDxtYFcoJ0U6MjAjRSoxbikuNFpBXEom" + "bU82NSRZb1ZWbHJiR2s5XWdwJz46IVVoK1lYIyJqbVYxXlAtM1c5ciYjNWNmKTdoL2ouLFUqWGhQI2E3IypWWDZNJ2M/PWojSDBL" + "QGY+aGFsMkpWUEdHRWtTV0Q1UjZiX3AhM0ByZDw9SmxKMUcmMDNoWHRENnAlSVtkZGFOUj5ONW1CJGVFaCtbTS4wPyJIQkkvZWw1" + "Kj8sL3RwRidlTDpqWjVePmhHWUtwVyVoLEswNWNaZiRUWGowTV1VN19QOElYQFQqNGtjO1s/UjEoS2JnKCczQVBMZUs8Zj1VMCxk" + "YzI5R00sND9LbT9qcWtoWDEpbTxeI1Q1OkNoVyNVUlhpUk1MJkxULiZQaFJWQF0yS1ZIZmVcQXJLb3FuYSpXYEtzOnFTXjE3Z0NZ" + "b1k/Li4uNUs7QCIkKmN1UyNQN2pnU2s7OE9eSUJVWzsybSNhXV9DW1FYNEkwLlRSTi1tT0xUMUU2VFVLOERpT2FWQTswc2orLj1Z" + "LStfUFIrK1tCPiU6dE9gWj1RVGI9OXA7IzBJYGMpJydYJzxaNCY4UnIrLkVbK3JeL3UvOXU+OGVIK081dThVJ0lvZiQ7KWBtLy1Q" + "S2g/SzdmW1s9akpLK0xZVyh1P01IYDkwRys3cUpVMTEkYjQ7Xk8makctIWQtNk5oU19DWSchRTpNTTJ0UkcnXV9VbSQ3PT85Wlts" + "NjdcP11qQWpIYUsqQz8+Ty5GQ05mJThWNyVqV1hUcVlKOClqXiQuWD8jSW1GVShGYVo6bW9hdXVjJCpCPjorLSVEJjBHMjBPVD9P" + "QCJgNGJAIT9iMidsXkBBYmtsVWMpcThGYGJbLyNxOXEvQGoqV2JoRSMkcF8lKDJuWnNLZnAxN0AzUGQvLW9PNCxULj5tRStMcyQw" + "YF1KMGkpQW5RNTliVFFMcG8rWzU9IWRbI1drPTs+N1dMVzIvMSJwJWMhLWFqISUxTFJdOHAtP1E5OV9HJFhAN0oibFI3cXQ3Imkw" + "SC1uRkJbMFQhPzk6JyQpUkBSWFpNcW4qMC8mYVxSLGM1LkxwYSouVEsyTy1CYFlBWGckWy9AR1ZQM2ROcFBIQVQ7SEhbYjNnZDs7" + "M04+Zmk+TzBoXmJROG5xMzlHcE4vJ2QjZ2FlQjxwZVRGZjgnPkY5Yjw0IUZaODssQE5POyc4ZnJCNiVOZk0uVTEjKkg0UGUwJDli" + "KSM9MWtrTlonP0gpITVnOXFucm01QSluLnU7XzB1b1RHNnR0bDxeP1dYKjdrXG9HLmo4I0hwOGRZMmY9Lj00LiE/dCQ0Ry1fZjhi" + "Z1MpKEZRYnVaLFNwZlxZMmlBPlFSZ0dGTj0+cmJuKl8jT082YVtCMHRfYGlDbkh0Z0pNWFE8cElDcjZba2NeVEhRdGVHaCpDSi9h" + "VTMyb0ZzZDI5VEEyOjxeWUkvT3Q/Rlc+UmBHTFpuZEokPiYnVl5TKlFqcm1MM0ssW25RT2FSO1xFTWBgWjcmNCM1VE1ObzxsRW1v" + "NFNYZzdMYiw7dV07IkJbdDVBMlg2P2o2MTksaCNycHE0MT5DPUtPIlFlPTxOPkFbcmAic0duS1FbcjpZLkJBRipDUVInJiU8JWVA" + "bmVrbSM5YmYhXTFAUl1ncUNYInNzLjBGYzxHblRsNXJpXl11WmxvSy5IOVo1QyFYZihkTT9TSnA5XUczXD50XiQoVjNeOmMnOUMp" + "KExzTk5SaWlkWG5mVCEzXGg8TF1+PmVuZHN0cmVhbQplbmRvYmoKNjAgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2Rl" + "IC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjY0NQo+PgpzdHJlYW0KR2F1SExDSyZ0WShCKU9eXD1eNCIuM2Q4Zk1xJDVsTDxQZkcj" + "U1ZQNDItWCRzW0Jac2pIRUo8X2ZVPG5za0krbygsL0I5a1A+Sk4jV01NZlFnaUhnOEFFJERLY2ctZy8zaUBVOyI6OiJLMl5CQlxV" + "JXBeXlNhWk1pWUliRzpMIV0+I283bFhZSlMxMFRMUiluLTEqIj1uaDJvYm9oXVRNLl09JjxdSmBUZzxccVhwU0dcVGo3JiRoM2Y3" + "SFtPVk1JZipGbmgraXEzY0MxWSw1UXFqZWdDa1RaVj1CQT5GPz90UkQ1S2xMPzpfamhMYzdXMC8tKU9cJlRGLT9YQ3Q/RGAjKUE5" + "JD1UU183YDtkSSpWaU1jazYmLUEpUSJWVGhrXkBLNUopRWZhYj4xcUY5W1AhTiJqPF9KZlhkbC1DWTRsXjlKNDlxI2N1KkI9NFBR" + "TD5bKWpjTSwnJkk+KWhTXVg/dDEqYXNbITtkTDFwVSNXWSNiRV9kY2EpSVE+Vy44cVJVSDNBSz49Y3U/akhBXUlFa1FtKSxMWlYo" + "KCZCPkV1RV1tMzckbDs5aVdlWlx0IjNkRCpKMD1YUDEyKW9yUi1PQEhbNG4jRShUWUk/ND1fXitGSEshSF51TWhVaFwrTjlLRSU0" + "XT1TUCJmWEBrQy4pKytZakpTOiQobz8rTiw9UDFLUDEuNDZPKlEhXVdbOTojMCorJkdYb2QhZk5AW0JXUyNdVl5OMyVmSicwWDlX" + "KVY/VEpBLE4scUcoV1EuVz8jVWtVKTEmRltMMFVwVE5pKDE+U2luM1RAWj1wXjVUNzV1WTxsPCgxTEcuQCJbT1dUbU80PipdSCkx" + "ZUpTVDo2c0JgZzowXWdpNzFbKjQpU1Y3MmMkLVNtJEdSSzIvKV5DbjRgJCw4M0FmbztPLkU0WT9xaGlPTHUuSyc4JkwoX2M9KUdI" + "azlVMWxOU0gxVWRWNkxSOm5iYGpfMChzQnNTWHJxdThKO0tLVmVnWl4mXzFNRXE6ZyQzYkooPHVDRGgmV1E2QiRJRCtPTEdYRWcx" + "W0VmSllqRnNGXDdDTGAhcTVvaFciX3QqQlgwXWs8Tzo9RzBlSDZdTURBQTg9RWBxPycuJ3JZPiVXSmEhZEVnPU5rNWBdZFZJYDwq" + "M0U0bUtlaEMkMF41L0RiOy4zYyVeaSlZOEJtNlwvOi5EOWk5OE5jRl9CSWpEcy8mO2FBdSQwSURJalpUR3NDY0A2X2s5LlhjZkVb" + "VUZXU04pY2FJWS1EY0hgV08vbmE4YURaImNuU0xZRFtPLUZqYVJPaUxhQUUxSlJUJEppUGwvJU1mUD80UmYiTisiTj1fMElWb2k6" + "X1pWOUg9QyhtPyJadEluYChRXUBSLkMlaD1XSmdDNEBicEBzRyozTTtUbSFBI2pQJjhIXyppTzEuR2tZcTolRDoqIT1nXTFOaDpG" + "JDthXlgsMUVRJVYyMV9RUEhAXlgmZkxyVyxYJmxMbHMrSFZ0QWRQYFRzQzlXXS8hM2djdE1sO09MdHAoL1lyLiNSXDlDPltgS01u" + "Qm8nP24kNk1yNz9zJDNMYjM7SmsnNlkrNUZQRT0yOmBdRDJjJ2QvNFxLTWZccWMhaj8sIU1LXidBYF1xYUdrSWhwYUYoRmYlRmBm" + "SEJLbDpVWWo6KjY+Jz8qLnVNb0Y6a3Q5WzlMInFERHV1SzlKajltXjlAOiVkLS84SiJGMVFNaiI+VSxZOyQ/VlNjOTc0LWlhdGIi" + "TUBnPlxCMy9KalsrRWlXRVBzQHJCXW05ZGNKbVM8K2QlcXB0SEpZOCQ8YnE9Z05wQ2xUQD4/UTFhaEhtcENNckoiSkJQUENII2BJ" + "Lz09KUtfTCwvQllEQ01eUkU2TDxjT0E+PVM8YytiOmNgJE42NE5hTUNkJ04+SXNHQGAvdDtJMWFVYWhSOlQ3RFpkRDVcaVspbVYp" + "Y2BhVDJMPT1MMWhIW3M6OTBGJ2BHYW5kVEA3PFVVW2BucFtSRlBRMGk9VmUjPmBpWE8nK2lZQCtoLXBacXI9KVVERFc8SCZHWUpI" + "TTwwLGE1QydcLWxDcGtWK29rV1g4a0dRaHRAUGVUJm1hKlo+M0FaLC1cQUxdVyQkWTxSSHUxZ2VvX21cQkAhJTRcWGVEaDtbOSYo" + "LGpkc1drbEMpOWZpYXMoaWthZ2lVQUZlJCcyMDpcMW5sMGk8P3E3SE1obysmbG4+OVN0UFdRYU1mZEA9cGl0U09VZE5ZTkVCTjxh" + "SW1DaVQkPDpWQWYiUU48UytQIU4oJzZTWDUkTkU6Pih1aCVBWl51L1BWclZoUVljSVFIOXRYODBeQjxGO0FXJC5ab1taQ3FFbWRE" + "LkpULkUrXlElSU9LOXBGMEhENTU6LnBPJVtsTShRWip0X0Y9aydBbEVcT3MtSDtRTy5dWnInOjteUGpZLGsqLC8va2xhJiNsOk8/" + "bFVhMElWVyFebSVQImtBcUlTM2RHTk1XSlVVaTBSclpTYFtHTjJwcyFCUCgvW1VSKz1PMUYoRT9BYjQpXzNTZmpKZG1GaiwrLlhV" + "VjBdJDg6bkkpWFdcZy1xLVpsPm1wLXU/SSUmSjJEQEFfMCxzJzs+XktzVm9fKyFSNVgxaWsoRCZUOzlSJ3JkP01BRHJHVklaTDdY" + "JmsoWToxTVNOcjFNV0FRWSFsXEFQL2pjUEwpRUEoSy80b1hHPCE0Nms5b1NbYm40O1FBZCV1TShZXEhhQzRbXTRDXCxJSEs2YCNh" + "PW9pcGZOTTtQZ0lWTGhXU3RXdS4hYlFbKyRSbEpAIyYlMixdQ149WyFEbyJgUnA4aCdfSXI4VVBEXy5jXSZhN283UT5xLS1AQFFO" + "LyNNb2t0Ol8hPGFZcGAwdSZdYUsrLixzY1RmbWIkUzNmWkEhR1MxJVJzR1I2YzA1cG89TzhHL3BdbkIwSk9SPmNZZiYpP1Nucjk7" + "PHQ/a2hpTT9bT0pVVldgSEReQiYuIjI8X1pvImUocmJdJWlhOWdiJStAN1ZFYGtBdGNQUSRdIVUuKkwucmBwJ15QXXI3UyQiKEdu" + "QWU3UFxObC8oQW81SGI/bUdKVkc0YzNBWENsOm1AQnNaT25nKXJaLT9eaGpGYlhNQklEVSZdJldeIlBENF1jLStvSlByV0B0KlJs" + "bjFXaiMtMmpYUUgnRj0rbW1PbDAlXHElTkVSSFFYQitpKWc7czxiNDJdL3RQWjpOaCU5QEpKJEhiJ1YucVlmcCNzOUU0J1hBWT9S" + "W150OFxcVGRxLS5pI2onWT9wLWdAXj9qKTtHW2FDUTFsZWpGWzhpTkM0WjNqKk0jTysxMVdVVis8XEFHS0dpRTwuKUp1NVtFTj9N" + "S1BZRENNV242VGo6PiJiW1RsPzQ8K3J1NE1zPEpuPWxdKEhiJGRYQV9mNnBocD1FMWk8W01LXV8hKkNSNz85TjwwVCwpUjspKjg6" + "Y0ZPcVVLbGtvP0JYY2hfODVkOmZ1dS1JY0dkV2RqUF1BaUIsPjAlIlorTSs0SUhGZm1zZGtnVzFqfj5lbmRzdHJlYW0KZW5kb2Jq" + "CjYxIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDI0MDIKPj4Kc3RyZWFt" + "CkdhdTBGOTY4aUcmQUokQ20mPUttJVpDV1lLJ2kyPGElYXVBbk1sWWteOyg9M2QxUm1uTypdNz1PNy5bYi4qdUlmWyMwbWFPaF8t" + "T2gvPUNOSUxaSTs1SE9rWUhPPV5IS3NVTF4obC4/PVleY2oxcj0kRzpPOF84cThzQygvLGh0UjI2QT9zKDVYYGhhTi47JHM2dEhm" + "JmdxTFM0WCVQYUM8JzE0Ti0odU8mPER0bVZVLl5bdG5DX0BEVjtCIUVzMDhfIXBmc3IkIW9QL05aQDUnR2M1cnVgNU8rMkRvKDw7" + "XysoNHJibWQ0ZyVLU2lTRE09KFQ6RFFZQVYnMjVRSy1EcnRKaEJhbjdfPnM3ZyIsPl8mO1slYVZuRW4rKmdAZmNVbTwrSEtMcj5I" + "LDgzbUg9IjpWYlJUPDJNTCwiI2xNKUM5Yj1OaFtfWCFZWSM3Ij0kU3A8aWJzbFlCNmQjaTZrS2gubWdwcmFWbEltNnJjMlkrbTgm" + "NFBTK207PyVIck8nSGEmPUVDY0BLNE4jY3EmM3FASl9BUjdjUTg/U2tncVVaX21FXVlbKFhMPmxQOFwpUnBxXE9BTkRrJT47Kk1L" + "RilMJyE+Lz5VMDZNdGlDIVIyVDxqTlhmLy5AcUtDWy4xXU5eXERHK2hvK0ovTVUuTUBHNUE7LVFdWm5fW2UnUFIkJy45bjc6KU4h" + "ZTJHLW5RS09ZY1YhQSFMZGEmQlt1KWtEKzxkMSZQdCwidWttKzIjRTs0YVlcWihZOzElQnQwLkFMNTpMOyY8JSFVRmM6RVMwbWUw" + "cnAxMTNDLzFGUyZnI09YLGF0L0hdS05bL1RrN1hyTEohb3JTakRgO2lPImpuLlUpPzBFNlZlazU5KT0wSlZYSTBLLDZrV3RQS0NI" + "LmFuPiZDMEZbcTteYkcjaUoxMy9qTEc4NG5gTUUjZ2taTz9iOFEiVnI5Skg3cmhhUEAiaCo7UmYtXzQ2VTpIczRCb2A1WDFzI0k+" + "TCRzJ1EjYDElc1ZKTyMzTFRLVylMbGNyalpUcVRpZEknKzlRJ0cjR2RcODAtKVVEP1VJb2JzKU5oQSJjMF5kX2ckUkJKYGBcalQq" + "R1NQUzUoQzBbSiVbUGAhSF9nP0hrTyJqa2RzIW9OMEwxL1FFRDlqLUQsUFwhUztbdXJpZjRuWyxeMV9tV2BtPExiJ20rNSdEMCQh" + "R1JpREdOWVpXQ1NTbUlrTm00bisiPzdxQ2coXW5WSllcaWRmRklgJC00RzZoaEI3M1onQl8oOG9PJjBEIVs9ak9dOVBMXFhFO2Rm" + "ZGBXUCc0azMqaDRANEhBRywlLUBZV2o1XD9fb1BvaENoazFATE09MWUqVXUlP11xVnAwZC00JFtGNURlSGVhPStNNHJmXDVbVFda" + "LjY/NmxQTSxJU0w7MFJAUWg8ZChKO25CX2pnUyZLUFo8QzBzNVdiJSsxWFZXXV9FdF4iRV5fcyg3RyhrVStycCM9W1xuLjZHMV9c" + "aGM8YlxITVFnSC43NiMqUDlRYGBzWzNGc2sqIXFYSyFwaytOIUtNPSlsdUYnSE5ja0tPXyxLXHNpN1E5KU9eXjFkIzxTMGE1MFxZ" + "J2dQJjlBT3RjJEAwbVwiMFRORjs3KCNddHFpdCI2Ry0zMGtPNVs1blhwMCw8KSZXU083aylkS1Q+I3NsQDBXQih1X05pZV5zKShW" + "Kl1cb1hQKjI2IShaXHU6bycxKWRmZyJHSFdtLTtmJHEwb19tO2o2JS0/W29dPzooRV1FNzRZYy0jU1BNcks8aj5DPkhvWjFRWDcp" + "YjM+NjoocmNFYTQtWmxkV0lSXU1MRTJJLSpWLlFecz9DMlh1QEBoPVg7J2FnN2suLickSFReL1ZPSSVJdWxPNFlTUy5TOjFBLDsk" + "Q24kKG5qU0M+cUoxP1NHbXBmaW8wW29uM3FjO1FqJ1okLDVKUV84ZyEmXD8/MUNMRTUwaiZuOVswalUsbEwhUzAqUC9EMnJQbUY4" + "cDs7QzVKS0lkOVhvQlNMZkZURkczLj9eK0BER1QyJyY8XEZNcTpqckgvNSxXUElUaEwiWFlbWFdTRGk3KDQpOFpRTSRiSWA8M2BN" + "XkJNY0xmNDlqaV9mKD9MVVhqYk41STBfYm1fZVAyPlQjK2NFKy8mRCY4b1w+PTRiazo1OHQ7KnQ7QipGUzAhbHUrUld0NUhobShP" + "O15zQiMsWTQvYV9HP2JtS1UtNjpsYD9WbW1rVEkkIyVXYldUKjVZXXEyTS51LSNCPGMmME5aNUY2Y15gPUgjUj5AI1tPOV0qPmZq" + "V15MMmBsVChVclVSJ1BwMCwzdHU8bi1IW109YzJ0I2praSFTWSlhdXBeOFMlXlpgKCkwb1smJmgyO1wlYy4ldW4hUjQhQVo6bV5M" + "YkFHJVpYUlM7JGJJT3QjJl9bWllzaUBMQkNbT0BHZF1aamY8XSo2IT48cVtsWEpqJzElMEQ5LDZSKFk+MT1tMG1iUyVXW2BLYC5C" + "LysqUz1vQFsnJlVIMCdBKkZtbCFCcm1WSylqSy1cY2E7N1dvP0huV0c6W2NgbUdaMkRRND5mLVpvTz9IVkRgVmpdaWEtQGxxVm05" + "SmJZJW8+N0IvNyZYNmY0YlQpOmFBWk1taD1BcTZqRUB0ZF1KOGpEO3VFNE50LT4yTT9lPjNUbm09UzZfKmUvJmVqZElwRzhuRj9H" + "IldQKyZPPWdISU1SNzdHSWllUGhQRWBCSTtWXDRvbUFhP1svcTtRb09WKFJ0KzlVPComMVVQVjdJPjliPUM8U14pOW9rKkwtJHAl" + "MUkxXElRTitRa2Akazk9I043cjZXPlxFQFpfKElARCMqJj5SOTBlKj1jY15tW15IYzciOjNATi05aWZtNEEoQmhNPzhVQiovdEFs" + "RVk+VEZrSXJmR2QpITJTNmdUIj4iXTtlbks+PENpPWwpZVFVXDFiWEc/JCo2LnJFZ08qNCwibGgxXGthS2Y/IjZPbjFqJVpRUSI4" + "WGcmKTNWMVthaCtuUT5jSCpvSzhSS2tyRjJNQltpVVBbNDhlbWVLWjVWbjQuWGs8RWY+bVlbQ0xKI1kuJFc+dG1ubS4tZS1UKVox" + "cls0O1VYJSZiMlksLzM1KkQ9P2hLa2FoclgqRTpRMU1tKjpQXDQ3YiwhImgxTUZDRWdxKztoLV1hV2UiZV4mdSdCO3JRcUlRX0FP" + "Jn4+ZW5kc3RyZWFtCmVuZG9iago2MiAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xl" + "bmd0aCAzMzMyCj4+CnN0cmVhbQpHYXRtPz9aWHNdJVkpZyZec2MjaFFgcVlfbEhmN0lCc3VoU0MiQkNMcFFRSitYWjIyVDNAQHNy" + "bC09X1AiIj9tL2dkbCR0Uio5R0I2NlxcbSEiXjhBJU5iVWhxdT1GXiEjSUhkcG1ENCMwUkVmZjFFVTNmbkdEUzVoXjpLWEEtYW10" + "RzVZKzcrOjlBSiklM1Q2QChtXy8uWWA9Wj9KckhDUSI2Izc2alNwUVFtWkFgRlViOCtvSlhmaVw0TyFGO0VyJk1zMSdTZkUpV3Be" + "IW9VZm4+TUkhJGNDVzFcSWFLJFtjOFFoUXAmcV9aJS49cjY1RFldKTZKNXI+QmxaOmhKJihbbFQrbWsmPjQ4YmFMT2tOV2BdaEZN" + "cGkjNGRtX2IpPS1USlQlUEFEbW4obCdZQywoX1sjVC8zKWFTIzEqLWRtYyxlPWYkQzttJCxzMzprViI/NzAmSywqY1opOnFhN1Ja" + "PiVjMW9sb1Y1WTstUjpgJjkmcnUrVjVoQzFbWmJITl9ubjksYyFjWzs+JWMhYzk3N1lUSmFrPUpGZj1OYih0NjtIJz5GU09odTEm" + "Nl5lYG9TUkxSSDwoSzhCcmUkaytVZUBOQElIVXQxV2I7RUpVK0tPcCRLSFtSN1FyTlROLlBEKW9BYSI0REE6WmJOTiJVdDslMGNJ" + "MzUqZlA+RmlaUnFJcigqW0RJZV8rVGBgPFA5Ty9lUmw3IWUjNGlPQ3BHc3MrI2VNbnQ/ZCYrNzVHQlM3Ik8pWFZoOT4lQzpbPyxK" + "TClESm5wUF8hPkBvUGp1KCdgNXVQbnJVLy8vJmBGN2woZ09rTHBFZ1JER1I8JzRoUkdsPEdcIV9GTEcvLWdOJDZMNW5mI1AnJmU6" + "YT84ZVg3T08oZmg0NE1gSlRKTk9HOT5hLD1kPGMpai9YUi45Si9QWmJnWW8zMVFHPk8wM1dWS28rWyhRWWomVExZTitAamonMSMu" + "VHE7bkIlI09ePEVkLUI8ZzM9XFIpSUkxP2deQ2A2MVBuQGMmVz9AVSlsUCZRWWdOJ0gnM3Vqbl1aPlZwaUVMalwmNz9TMzdXQSFN" + "RilKNS4nNnM5XUxHYVJuaz5XXjI6WjZRSzFDLjIiQDpLLikobHRkQzomUGpFbl1HKGxPVGc2VGFGPEo5ODwpVDJEZycxQD01N0E3" + "YWtvMEQ1SFlrQW91TSlfQ2AuPmtsNTxtQT0jWjtTa1hOS1I7Qi1RWyJKMTg8NkgmPlc/PnBfKGlVTTkmX2E+Ny1FOm1QXGlEUjFF" + "Y1s1V2VhUz47K05udFg5R2gkdHU+MFVoOUdyQmhHLm88WTFmW1dHSlI4KCNiQDBkNEBPT2hNJD51OWtLWnNOJWJXZiQtLG1BO2dP" + "KUFoPkFqTS0nLlgnSlFpamhOKzIxLksrUzE+IWxUXiNMJk1xN2dQMjhUNCxQbGQka0IiWC0pLFZANWZCbCwrWidtSm1ENl1DdGZF" + "U05MQVVSTE1ydV8yOyVqPl8icl9GK0AkaURyWlo8XlpvO2lmcEZtMzVAW3NbTj4qVzRMQUFhaFpRZzs/WjRuI0UiI1spaTQuUllN" + "OkpDNCE+T1B1YW0iW3MqK1RqSm8jbVxwJUFDaVx1LCdiMSNLI1RWUS0sOWQsbkdaU1o5Z2NSVWosZHRbRE8qN3IuK2FqIXFGaDVS" + "SnBHblM4L0VedW5VUVwpS1omNldGNDgsZVQkKFQyJ0d1WnJuOkxLJDRcVEtRTD9uc0w0WHI+MmoqJ0JrOFAsZVFbVUVGQ2RtW1ND" + "LFsmO2Q6XyxkNVkqWCNRNmA6Qm9gVz9fbzJdNU1JYlMlNWJQdE5aaVpBI0U7XSxFWS4lXVhETEJRVTdyVmBmRmdtV0E7Qk4mPDlO" + "IltkRF8tTDxwYVo/dW5wK181NlFBdENXYT1PRXNZNWcscGc2LTEtIV9jTURBQUoiRkZnXzw+N11wUyZGWWowS3FHIjJQWzxiPFFW" + "Yjt1X1UmJT9fMiFGL0puVUUmMj1AczRSL2BYYlxDYltIQTg8KkYrZS0hTCxgQTMrLFUlSWRuS0tNNGY0J0FvUVtgcGlRc2w8Ylgy" + "azZVaUBTYTMtKkNdU1lGJlBUQV1pKSssTzIxLT1nTCZkUV5pTlY0RHA1ZnJuQ1RlLlYnKydeJTl1cFZGYUVMMCMuOVRFMEZmQClb" + "MFEnKEJfKHNETWVpPE9YPWRbSEJOOV1SLVhbKkg7RlQwOzBbYm9kWm4wVlo9OWc6N01bWjpdOlI0WEZkOXViZ3VeMnNDRU44WiY4" + "UTQkdFRsYXBIXW8pZWswZ05NdHVSPnBaITVqU3FLRVoqPyZgbUplIS5HPDZFcEtTTzBqIWBFQVg8bG4oXktFTCdiRDxBLEJHLm0o" + "STtdZS8jO2tvb2guMWc4TV9acHRuTERYNlAnaCVAKW4sVzFeYUtPaTI8YVFjVFNsLDdnJFtdMiNoYT4yIkVOIWVsQiglKThnJ0sw" + "cUdaIlo3MWNjY3BpO2UhPkUmKElQOSpfXjNyMXJXNkMrY3IkTCpjUileRjwmYm9mLEloRCJeZzxGIlBeOy9oUlopN1QkZ15lMHMq" + "ZGAuWiozTTpASCIjPTlmajNoQE81ZnUjdW8wXCg7PmlYKm0mJF8wQWtTTUo1UU1NSURfYG87dEVJaXNhZF1XOl9LbTlqcWElZi5C" + "VlNVQSplbVRlY05uX1A2SD8oIVExM1M3cFQkKlFmVmJPQCQkOmBVZTEhLjJBbD1CWycnRWJrJlFuVDo5bGlVL1ZsYWhMWTtrQmFk" + "UD43TGFnbkJDckE5ajxpQHJEJ0AvaHNrK0VBVzkoSVI6LDkqMDlCSiVgM2U+JmhzcD1fUyFicishJWlWIj1JQj8sM0hxckVMYzg/" + "YWIlO09XPj5TTDVsWVNyJEtLMCw9c1l0PyU9bnVVPU1fbHNqZyYuS0k7JkclJ0EhaXErbT0+MGdOVjtGVVo1QmxnM2NLbDo+bzVU" + "cTxpNTFUVVJHPkdeaiMqW2ZAaisvSENBJEJfSDczSjNBSWopdWpRPDJxU1g6bWFHMUllXHJEbjtSME9kbjcyI0Y6WDEpdVc6NCdj" + "bXJHJ0luMktia3BNN2ZYcWk2XEA0NlRtLTMsU3RDMU0lYlI9UGAzWW1eJ0xHKW86KGNnOTB1Ki8wIyNjND04alFHMWBeZmpCJVc8" + "am1xOSJHLz9iWlxBI1xlNFVOcS5QYVVcclNDOjw/WnE2YG1lcEkrKExYNk9RLUxTKi44JnFhbGE1XypZK2Y6YSxnVGBwX19vQFUn" + "Jjw4R1c7bkdsTzRVJyRMWjcoVlNIa2cpKGxFRTk9YWZnbyREazwvP2tdPCpxQkwyYVphUGdCYFAlIisjZVdlXFldTFQ0I0VjZ2Rv" + "YCRKUktsRUNAXGEpLSUpZWlINkMvQlIqRExtPm0nJFFaaWtZI3BBPTNsPEVlaUVlYThCXyFBTUVaTlQzcVRCVixSaEw3LGowN28/" + "YWAiSWZmcztyRisySWwhMydqRCUrIkVVQjo8OVsxaUldO2xpW1pVcGNoWl1IMSZnUk9AYEtXLGcoJDJZQUJaT2xeOz1qJzh0VjdU" + "RE5mZSJbNWcxXFxvZzkvOUZnPG1HKj9uYm1sIi1FczJxO2BWIzA6TjMsRzkjWj4yLD8ybDRlL1dfJVllTk1gNU5iPTwqRWk+N2ZI" + "bDE4WXJmJV1XTCQ1XTY3YkVRNikrS1spb0I3S3BbcS5BaWhTMW9pNEhvRlI4bWJEOm5WRWRGaTlyO3QmQmtqZmNmTyRcL1ZfKVBS" + "OjBaUm0wPXBjdFgmSDA6JVNlWitwS200TCcva106VUlDdXRlcF44SmYhPGZZRypBRV9HKVFlTnBPVz45QywtIjshKHVVbTJWNVhO" + "a1pSIlRAU2BtQ0xWNVo2Ry1CZjlLKTE1UG5hQSduRTRSYClcSmJiOVdAPXA3IiJFRjQnKz9vPjR1WlIjMTM4ayJHSitGWEYuWz1c" + "RE5tI0FSU1c3TEhZbHVYNF9xOWdgRW5dJy8sbzliX1NYcl0jOnUkMWAkaElxVC4nKic5JkVzVFhEYGBucEQ1XWUlV2RbZFpkV1RN" + "XU0+cmZIKm02QG1wUDlJPWM2c14lMTJRQVBIYGAlIlJoR1Y9ZC4ncFlTUD47KWo3bD5lZ0IrMkw5KkZnUlYicG0ybltqNGdYMisu" + "N29JZzs4YG9fSU1lJjdjLjYmME9sPWU5MDVoYDY1K25QLTtIcDtSbWtHZ3RQM1o8JFgwUT5SaU9SOFU9MlZFNzFBRFlfO0MiQipG" + "W1QmL2VGWXIwYCxJKHJALF10NUxlXjlJaTgmKHFTT1NGQy88Wk8lWG1UPFEnMm0vZjBAYUcyQzVjbSwiOnFQWHVCJj5IIVtgZnVS" + "TCpaQFVyT1ljPzkhUXFRXT5qaSxtdFk+Yl46a1ArKDU+SCMtSHBqJUpXcCo3V0pSUCp+PmVuZHN0cmVhbQplbmRvYmoKNjMgMCBv" + "YmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjAzMgo+PgpzdHJlYW0KR2F1YFQ5" + "bEsmTSZBQDcuYmMsUjgnZVNdVGZpLFFKREhlS0MpYSFGNShXb1dsN1w+cjooZ0hYUUc9XWlhUztqaVYpUnAlYWI3XVJkb0E3XDFh" + "cVJQSVVcYiE/I0ZJJk5yMFtWb0AvMHJUK1YkJkFpVEs9QT9QaE9eNVdvQzBmQS5nX2xOTmpoYCIiQmFxRVElQDJyLCYxWzUrRTJt" + "XUs3YzJtQFo4OVVELGlMcURlJ1xtbHFgM1NZdCMzYjkkV2xgWy0hRSU8YHQhO2xwQW9GOFo+bkxPanVaQFoldUdtVlosPVQ1N0hw" + "RGMvITVZVGU9TnVgVjpjUEghUC83dUU/MStmXEI5MSVvaiVgVEdLJ1guIV5FLD1nVHJLZG85RDBvLCJAZU4wXUtXWiVUJV4mMFU2" + "ZGEwWD8zWjxOMTtxXzlSRGVDK2tsa2JyJWUyK11DZUFBK1c9SkE1UUVjcXBwb0c6YW1nL1MtW1chJTdpdDolUC8+VDRVQF5jQ2BW" + "UDNSTSIqS2wxOXFMJC02Nz5ha0wlc28jSWMoMyc/TlVoTEpeR184PkhdODJxUkJSMko8Ny9pPUUrTTQrcDEyO2dnLHNXRz5mJ0w/" + "bEBUVDEhTDgtPVo3PTBOWGdVVk5GNTJtNTk8Sywza2ZTcCRSWyZfODlcZC5wNk86R09yVCZCM1hqTSUnKz9oZDhbKUFlYTk2OSRR" + "Wl4sMVFkYXVOXGRtO1siXSZeI1pcQ1xOJm00XmxWOC1RS10qXCopSSZiRCNgR3RGNSZRZzpyRHRwMTVqRkJXMjhLZyRLZkNgU1dl" + "Rk8hQzJUNDVcR1xjSUtJM1JZbElDdDZqWSVNK0VCPU4kI1NwPzMvUk51P1hMMmd0ZlsrZFdVbmZfc3VKVSZTJUZdYV4iLk9qRV9b" + "T2AuK0VbRTs+NWZOJEUvXixnc1pYYS9gO1QoMGQpS0Y8PCZGa188SzNbZlpVJXVpRy1NQVFHWk50N3BMOD0wPS1XPjNGMVpMb2VR" + "NVNGQlJgKWpIV1pSVFhLYWcvTjlcK2EyPSE8ODpYSCpFLFdKRXFcM0lcbVQtMU9FXEA/MWlWZGdGRlAqZUhcQ2U2a0ZDUUtRLltk" + "TmorNl4qP1xePXFPbWc1LGp1TyQjR148TCZuRmcvPDtMUEw/MC1jRDcqbEInbWhdRzAhSFFNXm4jbVUtKW4xQiZOXEg6OXNcOyc2" + "KShfL2xdVWFeISU7YUteKC0jLEg6WFwxQmc9NGM0cTM4S181N0o/TlkrKjhdYW03XmN1QGNMZS9WdFA4SzZKUGxEM2xLXll0XllL" + "PyRPaUYrbSQlVCkyKm0mWUBUVXA9JTtvTS1TKTtsXUw1LiooRjNuXSk7a1kyWik8W1xkRGJnbWNwYFg2I0I/VFw+NmlzUVdrOyQ7" + "PGEjUnM3SkU0PS42UlwwTU8lMFM2c1YxLVNSJVdHV29gVzJRLWRvZmdlVS1bWCloOEIiTkZhWzZHLTc1N0dFW2YyS3JiQTZbVyFS" + "bEZUcm1qOUhsL0FvSVhAIi5fQ2E8ZUQ6bFpjNW1RMWg0WUNwNksySTJ0PWYjZ1I4NFZxVDc2YlZvXCFXKiEsSCs0KmNlTU0jO10y" + "Skx1VDZTdUdBWW02dWMhRU82KGxlWkxyJzJZR2tkMiNMNlNwW2NFZ1NJRSM4KkMxOjxIXG9JW3NEXDwsK2Y+WDM2LSpjVjxNUW4t" + "QDtxTV0pZWxtVVtBJCVGRVs9T2UpRE02akxwYmRYKnNITz5XUWE9KVoqQW4hLlsiZzkoL2VMJztpLFU5Lk8wKmZpMVE7JSdPRSNs" + "IWA7LFFXTENlQG1KT0VFMkwxIWxJcD87Vilua1YuQjVLUzsscFVBOiVGW0xPYzBPYzlodWlTaERPYEldLlAwSW9WKFxjWidQTE9e" + "WjhvJXJnREwnK0hfVEg5aSErQnAyMCQ/JztEUlFXZDgqR1xDJStXWilXXSQ6X25lP188QzZFcD82MXMkPWVtL0MnWkYkLzYsJzVl" + "R29UPkY2VV5vISohJCJYRClwYUwzOmMjajhfVzVDcENndFdkRzBhND5PUm4qXSlDUkZQQF5bPjZCUyohJDleWmpRJDxdX2ZATUxC" + "QV1qLVRVJ2k4P2ZPY3NrKzdYL1hCYk1KUVFmPHIrLFRIIUB0ailsSlwjRUVYMStPcGAjNWlYRi9sL1FdUmNcb0AmT2EzM1lNMURl" + "SFtFaVU3ckUhMGpMciZmJ1p0RjRaJkxvQS9yRUYsayxybE8+OF8ta2RbKTksIjk/WkhPbXAvNUIvQilEZTs1IUtkXGwjJyMtVU02" + "XCkpaFF1MCdaPFNmNz5aSEpUWCFCSVpmam0kLG1rXktQImoyaVJxVV0pRidIIUA3Ill1Z0Y9O0sxPE4rcVxbQ2xFVio9JyIwU08s" + "VDcrX2F1WWpsL1UvbShmIVYkUXMtXWZZa2xcWDNRbjwuaGNeSykuajVObkBFVXEkVDswMVFVZVtYa1AzY3EtSmVzXTQ6JlU/OFdE" + "PV5GbmUkJGdmcjFSXWwtVG0yY1lIWlk0YWY6TGJeJShpXFUmUCc5MiMqWmA7PlZNXjhsRUt0P3A7LDpRMVNxSF87YWY2JixQIVVd" + "XEQkJFtQYic1KyI0WUszUy4lWDgkJDFSKk5RQj9YaUkqXTZNaDUyOFdLaW1tKyRvb1FvW19fTCE0ZWpRTSFncEtvOkVdQ0VDVVJ+" + "PmVuZHN0cmVhbQplbmRvYmoKNjQgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5n" + "dGggMTk0Ngo+PgpzdHJlYW0KR2IhI1xxYlE2QSZIODY4QF1FJSM9ciQoJ15KQ2paazY4Q1kwWDIpLSNta0hYNlFBPVJxQFNgZHM3" + "am1uOE02XTVJK0tVRk9RKkxRR0o8bjhTKFgyQCZGa2dHVEA0WE1sK2ZsVyEyOD8rIUtkTydTLG1gJVVIYWRpR0JBO08mQ2dCYSs9" + "WD1uOGckWS8tJk1uWS84THRoNV5MYWArUkBodTheSjNDQzdwS0IrQSlrKylGSiNVRV4oIkBpJFw3Qj5DciYmL3JDVlE3OSFkdElm" + "ZV1tSyJ0SkQwNjZkJSZuLjFcSUtqRXBjN2R1SE5XRTs1Il08W0NJMDInOkFBXzJOTzc1Xmo7S18vLl8nIzByLEAzX2FwXk9GPC8u" + "aWM+VmFvdCpfYm90LlpZIW0mVGhsYj06aDFjayJPMWM3LC1cUSMjWUlbVy4qc2gzM3JsNiwkUTwjMitwLS11LkgtaSZMckNuR1dw" + "XXIiNWNWPCMpJmlrVjlpPEZaJkUuSWxlMlVQQS4hZ2MvI2cjbjNyPF9YMlBVKWNALjFpSF1WSyNedGJKPF1jWWs2dDQrMGRoIT1n" + "RF09PW81NHJuKEstK0M9Tjw4VyNRLScrQyMmIVpgaE5BT2dsJGdcN1M3aSs9UDYjVUJaVj5AMURGRjxQazJ0K0A2YkNvOG9GWjwv" + "XUBkX0M2ZnFUTllCQHMiNFJbKDtNLmZtVTlHVzFWVElWP0dPPmErU00hI1JbJU4kNzteZm5cTVlqNThfI01IZ2k9aSQhP1hoPENy" + "bWc5RTU2UzhQL05DbThsV2BWbXI0RUUiX2wxdC9vZ1YnQTtvVzMjKzsqOUxaLmlWUzBdM2FKOF4iU1A9TFlvTSxjbz9BTCpGQ1NZ" + "MjNbIWppP0RwK1EsTCg/NTJ0InA5aXEiXl0lM18lIkBCZCFHKy1JKl5UbzBoXyNwJChKMS5aMz8vOFhWTSMrLDhqaGlcYWBXSDEq" + "cmJrMD9EY2NHdFQ6Ty1nVm42S3VkLTIqUCpvJ01McSpINWMicG05IjhTQ2BeaSRRNl1wRnUjYVRmbSNgb0gpT0FkbGRlO3NNQkRB" + "XVwvOlk7OSc3TW9bUDEmaVlBIzlGN3VBLiZNTWpmWGlKNDxLN3FiLzYnazxNJDpKTDVzZVJmO1lRUmVsR0NqV11YdT80T2NSSidq" + "ZWVnbDt0V3UoJjlddU9QU15IMG5cIVhEaj8nV2MkKz0wRWZORUZMMWpiKVtmTGlCWXJkJkUobjUwOGgodWwyMltALldRO3QjJ05o" + "RzlEcEk7JD5oaUtzc0VsMU0lJ3JvWj9OazZrOz5jcXBLQzJpXVFoP19TIUkuRylEbDBTL3BEXWFSJEJ0aFpVRkZPMiJsXF9oZGFS" + "b1NXIjNgajI7OksiSmdRZzUnJFNmWy1JOTYhdG9OWkEzKCtLdDQqOG5gRU0jJlo6KG4hYkdLR0kwQEhfI2RhRF8sNkJCbCFRQUxQ" + "JV9qXipPJDBxImljZ1ReKidsVyo2Rz1ebTVBIjAuNk9nVSZVVmxUKU0hIi07ITNPIlpwKmJya2JdRShxMnRdWDxoYlhvUC0nRmA8" + "LmohMERYJkxpSGAlZkNSb0lvKjRudWwmK3ExaWRXPWtMb1VFalFxbXMsPlhyVCJJMDtjL2JdcUk9SSRwLFs9LmZpYzdXLmlpU00s" + "LC84bGM1J1lrNVVhIS9MZzAvKTpAXTViZEM1altrNSxwKTJlP2E3L2Umbi85QiVbSiEwa0VCKDgncz5VaHE6LDYySitoWktkY1FF" + "PSdaXmxdJmU1Y2UxIixlOHNLWDY8J0xnSlVzWUctRHA8UUc1aHJYW1UxJCkrOCYyIVc9NShtP2JrdElqWnJCUDlCbTY1N2xzYkJW" + "Jk0hP3IhLVFhLF9sKEVvcVdUaD5cPiREdFAlKEJKNjldcjs/ZjBfaFxOUWhQaVRWZVgmLGZYRVVxSUosSWVHazA3ZEdfYFJbJXE4" + "UTNrXW1zMHNiRSlANU9sZE9ncj1pJTZQN004NXFgTylfR1I2KGJvYVtGbGd1XWxIWSZFM11lYHBtR2oucXFvRXQyPmlwND9LUFBv" + "aGUsWD8zPV5HM21LW0NNcD0sN1pRMFpycjVcPWtpMj0sQGFcIz5ZMUcnZkZEb24wSiReMmJRNCQ4NzN0SjwsNF1MTls+N15TRF03" + "OFskRWskL0dAU0A8YHJFQ19yWVRdJC48R2ojLzEnZ1QiKlw+TSJLMmlEUj0iTVNrS1VbOT1AayImNnFEYCtmKy0pc2c9Ql0raVNF" + "OnNdYS5hSUBKS0cqP19mPiYpSEJsZW1ISmpuMmtMVlQuNk9sIXJGPVxBVEgzWiNjKVNhO25IO1pNL0A7MSR1JCdKWzJQNmZMNzAx" + "VkFeNGtqTjNYLiRcIypsVXBvTE1TbGBXOFtCYiMoaD1HTUtZL2dEblopaDZrMipZSSFualktJ1VoaTxJJUhZR01dYlhtSWIsbF4q" + "bURyWlxcVmsjQiFlYj9XaiNOSzpcTDZlKkwuIzUkNEE8M0FBS3UyUyk4IiNedDtFM0JiRSlISlAicFViTT03WEdgZSVDPlIoODRG" + "UTM8KjtwJGFvcUAqfj5lbmRzdHJlYW0KZW5kb2JqCjY1IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVE" + "ZWNvZGUgXSAvTGVuZ3RoIDE4NTcKPj4Kc3RyZWFtCkdhdWE/bFlrS1gnWXFLSFk7bEQ3T1lxLStyViElJDEnbyouQE9PLyEpUEwu" + "STBdai04VyNuVDdvb0oiOCUyPiQ8Z2w0IVYxP05XRUhkOyltNlwqM0E7SSU2QzVpJSFMQ0I/bShCKnEmZCxdR2ZrRSkrLTsvOloo" + "PCsqOjdcWSZnPj1CU20oY1chYyFvSldoQEVRWlwrdHF1TypOXS5AdWtYOWdAaV1aZm8/TmMsQiJHIllhbUIkYk5iRGJfLCxgKl04" + "aktoZ2NDJCxDYjhacmw2NyU2bkpTSUFBJHFMbmRtZjUoaUgySWVMYl5QK2xzL1hHWWE7PmtUXWZJS2VLQ1NIOkdtKXBgT2M7JidF" + "IWVLb2ZrcG8taC9PZUNTbzYvPFNYX0IxUDZdI3M5Q1RLclJgNm9eJV0xJF5cPWxub1lVL3RoYSlZXzk+K1RWK29JLk9aRFBOYkYo" + "W2luW0cnInVISEtoW28tO1UwXz9ZPSFDMEItUnNedS03VVVQZzQ5a000WzFrKiwzUGo+YG9CXWAzLmBKU0ZTbypfPEtoc1ZeTTQs" + "MCMmNk4iV2w6cXBmX1hnQl8yLUJNSm1wIzxvY1thMGswbnVMbG07YSNQZUdndGM7SzY7bUw8JEcocTEhLC8vWHRxOmRBMSgxRSki" + "TiVqVF1QSnNCZSZbLkhIZlZecj5LUVBDSFxqKDlPJiliN2BgLD5INGI1OUtrYTJgJXBXM05nPzYvTEUsTCtsWmZYazwtZk4kTSI7" + "Xm5SLi8yZU9DJkFCSDYsQDA7QzRcQW1qZlcjIztrJkV0VlBWLT5caWonXkA1NzBNalxdblxHOD1DblZgPFk0VWp0TS8sMUVoMG1q" + "JVh0Mz1HPy5yKEhkSitzXmNRL0xiJk5pRUtqLTdmMF1oQSNbb1lDdGFEWiQ2VF5pTmpjXT9zN3NxVmJpP1c6Y3RcYUInSy1iOFZd" + "ZCwwQEwjQEo4LCs2J08pM1BUIklRMC04JUVkRGBLbktJayRSXm0uITZrR0U/ZVRycjdGVWImPmtTIUlnUm47dVwvK0ksM1BBPWpY" + "LDtqXCYxOlBldVxHXzEsXlNBPj5ecFhYKnJHa1hyU1N0ODZoSSowOCVxalwoMXBsJSRsL1RxTys/N2x0L0FQKCQyYmh1PmhqJTVJ" + "UzNmVmZANmFPSEFyWDFbL0FoMldOQUM+MlhnXmlJbWNVaSdMX2lsdEY4RldkXCljSS9hIkdWJjdgL3BHbkY3YTwuQDlCaUMvZFkw" + "SzJhQSwqaiFTcj9AInExXzRxIWJ0bXNxam1fOCFZVypmUFhmPmkmT1FNWG0nY15Faj8kQ05TLVE6NTMpbUMsUidsQW1lYGZgZiI9" + "ZkwxPU9XXChCZ19bTCk+akpOXjUxIk1MMGNja0htMVhzczhBIVdkMyI/OjUuZj9fcE9NRyFEcHUyUXVPSj5FZlZzRzI5WV9DcSk/" + "bTdjMkZaTWshLDtobWJHclcyKmpHYmFnIWQ8aV1oI0wkcmZCSFVjbG47NixjZENNQikobmFGaSVGKGVJJCpDWzEuY2ZJRWVqLWBd" + "OG1aUk1rLSM/UEBqJC5CPkVDVWozPWRWLGVZL2FGcCJgZF1xcUA4dGhYOG1FdWM0VkU/PylIXj9YQiFeRGtubVMwVDRcJllbOyIv" + "QVVnbHRXPF1bdD5vQXIpW1ZEW3VVVjc6UCFRcGRAdEckNz89YFZGIz9kXkQ2X2sxS2VmNUc5TVguaEYmWFtqOT9yQGVFO2dQKy1v" + "UzFiLE5HOHUiTy4/NUFCQzdPS3BmYD5sbFMkYltiQmhobS9oTkVvWypSMEkiQV04RGJqLFQ2X2tjNWZbU1M4OVdYYzVTRzA+NW9N" + "Vz9aIm43SFlRaFxYdCRnKiwjSm0pMy1ILjlwLG84KU1mQi1LRSJbbFc4J2stT1dHOmBJQmAhUlgiKkhpKkk2Ik5LWllNak49ajVf" + "NSlSYjgrYkhjImg9J19rOFJvb0RHTD1JN1xibSY4YC88bjA5YSldNEgvNlghaT1EZ2dQRE9Ca1sjNlNIc1loTWFNRGNgbEZKcGFZ" + "Lms3bnJlJVFiKmVTY2UpY1RDb09na2MlaGslR0JQYF11OnVUWTV0JTE2WFYhR2ZDUTotPk4mWztDXnEiRk8sWVxnKFtMLFBkNDN0" + "dGE8TEovZl5cKWpMIlYjamE2SWhvTlNDMUtgN1FKQWBfUDpRL3Q1MCVeNU5cQCtObG80LDNdKy07YjdjSTUpIUBpKFxMcGJxM14q" + "cmdTUiFXLyc8NWxYXiFhKiZgSGpCcHBJaU0jaWsqNkMsWXNkPypzNjo/bE87IVlkdHAqSC5MZUU1TT1qc0NgTCxMLChKcVFRKjts" + "USxCSCg2ckUvMG4qMChBTCJnVC9VW1FtK1ojYzdGZVk1WURxcVU9Iz9FRmghV04vW1c1PFtPK2VFMWVEWzU6PzpMRGc6cSonP2sp" + "ViExYHJocVdvcWN+PmVuZHN0cmVhbQplbmRvYmoKNjYgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURl" + "Y29kZSBdIC9MZW5ndGggMjE2Nwo+PgpzdHJlYW0KR2IhO2RDSldcVSdgSD1cXEdOKjAubHFxUUcscy5DPV5HZUQ5dTQ0JSRFNHMo" + "K1cxblNgcURaI291SE5sUjNdXiY9aEdBWVtBbyxFZj8/RFBTR1AmRiRpYSomcEcpajdgTlhcU0pfQ1pCIUhqNSxuSVlFU1hkY0gz" + "U1BcLXVMcWdHcCo3Iy5EI0RhJkhlLWdmOkRJQGAlUFtqQGY/KipIUyxrT0RiSkMqa0NqWz9VbiMrXTcpbzI8QWNrTW4hQSs+My1H" + "WkEsJ0NhVTZyRjVjbFtOYHEhbkpaVEZKOlU3Py1oSGsjVkxDQEFQPj5YJ0wiKEhCWUtyWVYycl8oLkssXydhKkNwPUouSSZJaiso" + "bT5ZQS5eW04pTyVYJGImRSFycixEPDI5ZCM+bWAxY09NKiNjX1xSVlxCWDxtJSpobkYrZUVrRzdJNV9MZWRTbmZRTlhgLSVPRXMt" + "PDFBKk1BaDdGUDM3YU8sKzQvT2dbbWBxJ0hxR0M5W1pNY09gOj01QWZOJFs8NVd1TlNrMD5gOiY7bEdBJktaP04jW0pTPDIiWm5L" + "a1psSVdkJG8zT0VWTHFbNSk1T2tAVFhxTGY/X0tWZDokVDxWTC9UR1AzKGAvL0VPaS8+aEVgQWxATSNyRk5LMyJiQl5PQ2E2TGpp" + "biRnJ2YlJEVvKDJPYEgkZGchdDhFT3NIcSgkP1QxaW84dTcuZ1lRSGkyIzxNOi1yNzRNRio4cTBYTWkyWzpmT3RBJm5fbEdbVTld" + "IyJmXEBlKSc7SUdgR3JXOytpQzkxNTdLTTEiQ25cIm5jU25yNlg5YEg1XHJFbW1rRC8mSUhBUlBKXVwxQTttQE4iX1s7OTZbMFNI" + "a01VX0lLRTBrT08tZGV0UD5zNCotK19CYGNaPC1hbz9CLCZdb24rP0tDYT1jW0lCJUFeUGotaWtqdTtDOmVwT2dbIiRMRUcjLF50" + "RTg2SEluVUgmODIzOjsoXDdJTz5CNWtaKT9ZXz5lX0tWUkpyXzxFIUlkVDk+PiR1RDBMWURAajRsQCZOMFJkUG1IcmJWR0MsJmIq" + "PGNeLyQ8bT86ZWhJSTw9OVduLz1ONyNOQTEtJD9xb005ZE08LFBobFYvZm1DUiwmQUY8M2lsIWRTZyFrLTFga1JScURpTF9iOUYu" + "OFxdJjM1N1FLQEssOjxcO0dMZVNKNV1LKU5JOHJCOyo/I2o1dWUrclVULUA5Kk9jJTpnPFo3KzgqPmVgQVs6VyspImlwNid0XD1z" + "b3JSWTphPXQic2dVc1AqNGNxJTgocFtBO1ZuPzlfRSZoP1BObjxmbWJRKlJdRklsaXIxL2coJDhQOCg5azNEOEBUNylRIjp1Vl05" + "TVptUzAtRyVPZ1l0R2dtWU1iZjJFaS5CQ11IUiFlYCUlOl0+UChVQDZNcSZkcEZ0bVA4JmQ0Si1pYENfbm9MPDpIW2coXXAwNzxi" + "K2oxW2BKLmgqQlBzRzxwNEtAOSwnZCdSR2Uqc1Y4RGFgXDY9UGxRRF0qdWpmUVBfKF4tX1ImYlNjOV1HPCdGZV9VUS5jNiJeaStH" + "RysnKWFbRFhQWm5MVGZpUyc/U1IpK1krOzROIj1FIjRIUkhjLHJzXldpUz9xcElxUkomZysxLSZ1KTUyLGUhMHI6N3VnNz1DKmUn" + "WXRgIm4qblMyXVltVExRcUY8JCZaNzgzXjZJMEpFY0w2IVVAOCFXbEFMXDxOYGpSNnJEXFNwVCc+bVRpZU1WSzFqVUQ7US46dVww" + "b3I/JE41MG1mIWo9SSFnKDJXZDNRJyFJKSovXlw2Uik0YkBvZ0hNL3JrTzkjYilqPV1fUj5jdC11LE4lIikhU0MzUCk8NGI4RTNY" + "UDg3YjRfPU5RJEZyZjxuVTAsWC8rcj5iUjgkYVtPWVluNVhuRkBMcDokYlhdNEpbbihqVFBhJ1tsUDBPUmZfJ2FrQE1tYlJOajYy" + "QSx1MShXLUB1KEsrWCEpQlhsaUY/JGVaQ0YiTUBsOWoiXXM4LjEnRClLRTslLVh0VVZXRFtHYkAoOTptPDRuQWZeZjQ6bVtKR0xt" + "aEVfIVFKQkk7UG1zTTxuKjkrZD9BNyFHLlcoSGRPPiRIRUhhX1YxZEJSR2UrWS9TcU8oPldwaSY9TCIsUyktSW1HNSpoMFpJW15n" + "b3FhbkdManQ2SlEpR0pFNERgREpQW3JCamRVOXFaKWUzZWFfQSVqUCRNND4mNCNValZkc0lkS1xVaTReSmteTSJsWmE0UTlKdW9Q" + "XE4xaEkyQCZTUy87KnQ7TmBkPydrZjBNIl0nLGYvMF05PGFfIXRHLGw2dEp1aE4iMkpjc05OXWZcVjEqP0szNiRCMyZnLjA1Iz9f" + "czRPXikiKGomZF1SPTwmclVwbiJWS1I7VmQqNyI1Ok5PSkU+JkRxRCdWLGV0aWAoPmBkT0R0Ml9GPWhnSlEpKTRAYGpwLGMuZ19d" + "KUZhWjxrXyRHNjxdNU04PDYtVF1QUi9jOi43MGBDQWdvJi9gJmNwV11TWiZKWVg1XkpsWVpEYHBKQEEuZXROMC0lOTQ7RiglTzBK" + "R3U3NE8mKF5ibEpiW1VuaCdwblwwSkFxM1NqYjE9aUpMREtgZDw8XmI5S3AjWj1RLm04JS5PLVxhInQhbW9nLDQiRyVUaF0iWzdz" + "Q2dPdVYkKjErRTs1YnU8VUdcTippJjMuPV8nMXQpUiNuUVtsXDxIdUUxdEUqPXRzSF9CRzQzSlNQITt1QmY+aDhMVDYrclNSWkZv" + "O2pJJ0MoPGtHa0xqPy51UiFcYDNsRHUmOkMmLFUiSyFnJ2dUYzhoVCcmJksyLXU3OkQ6T2xqTmk6MFYiazE2LSZBMGw8TGotOXRz" + "WkxMQlxGYFpYSj4xaVpqXDYxNFR+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDY3CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAw" + "MDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAow" + "MDAwMDAwNTI2IDAwMDAwIG4gCjAwMDAwMDA3MzEgMDAwMDAgbiAKMDAwMDAwMDkzNiAwMDAwMCBuIAowMDAwMDAxMTQxIDAwMDAw" + "IG4gCjAwMDAwMDEzNDYgMDAwMDAgbiAKMDAwMDAwMTU1MSAwMDAwMCBuIAowMDAwMDAxNzU3IDAwMDAwIG4gCjAwMDAwMDE5NjMg" + "MDAwMDAgbiAKMDAwMDAwMjE2OSAwMDAwMCBuIAowMDAwMDAyMzc1IDAwMDAwIG4gCjAwMDAwMDI1ODEgMDAwMDAgbiAKMDAwMDAw" + "Mjc4NyAwMDAwMCBuIAowMDAwMDAyOTkzIDAwMDAwIG4gCjAwMDAwMDMxOTkgMDAwMDAgbiAKMDAwMDAwMzQwNSAwMDAwMCBuIAow" + "MDAwMDAzNjExIDAwMDAwIG4gCjAwMDAwMDM4MTcgMDAwMDAgbiAKMDAwMDAwNDAyMyAwMDAwMCBuIAowMDAwMDA0MjI5IDAwMDAw" + "IG4gCjAwMDAwMDQ0MzUgMDAwMDAgbiAKMDAwMDAwNDY0MSAwMDAwMCBuIAowMDAwMDA0ODQ3IDAwMDAwIG4gCjAwMDAwMDUwNTMg" + "MDAwMDAgbiAKMDAwMDAwNTI1OSAwMDAwMCBuIAowMDAwMDA1NDY1IDAwMDAwIG4gCjAwMDAwMDU2NzEgMDAwMDAgbiAKMDAwMDAw" + "NTg3NyAwMDAwMCBuIAowMDAwMDA2MDgzIDAwMDAwIG4gCjAwMDAwMDYyODkgMDAwMDAgbiAKMDAwMDAwNjQ5NSAwMDAwMCBuIAow" + "MDAwMDA2NTY1IDAwMDAwIG4gCjAwMDAwMDY4ODggMDAwMDAgbiAKMDAwMDAwNzE1MyAwMDAwMCBuIAowMDAwMDA4MjAxIDAwMDAw" + "IG4gCjAwMDAwMTAwMzMgMDAwMDAgbiAKMDAwMDAxMjc4OSAwMDAwMCBuIAowMDAwMDE1MjcxIDAwMDAwIG4gCjAwMDAwMTc5NTgg" + "MDAwMDAgbiAKMDAwMDAxOTgwNyAwMDAwMCBuIAowMDAwMDIyMjMzIDAwMDAwIG4gCjAwMDAwMjQ2MTEgMDAwMDAgbiAKMDAwMDAy" + "Njk2MCAwMDAwMCBuIAowMDAwMDI5NTI3IDAwMDAwIG4gCjAwMDAwMzE4ODMgMDAwMDAgbiAKMDAwMDAzNDUyNSAwMDAwMCBuIAow" + "MDAwMDM2ODkzIDAwMDAwIG4gCjAwMDAwMzkxOTcgMDAwMDAgbiAKMDAwMDA0MTM3MyAwMDAwMCBuIAowMDAwMDQzODk5IDAwMDAw" + "IG4gCjAwMDAwNDYzNzUgMDAwMDAgbiAKMDAwMDA0ODg0OCAwMDAwMCBuIAowMDAwMDUxMzQ0IDAwMDAwIG4gCjAwMDAwNTM0NDUg" + "MDAwMDAgbiAKMDAwMDA1NTYyMSAwMDAwMCBuIAowMDAwMDU4MDIzIDAwMDAwIG4gCjAwMDAwNTk5NjQgMDAwMDAgbiAKMDAwMDA2" + "MjcwMSAwMDAwMCBuIAowMDAwMDY1MTk1IDAwMDAwIG4gCjAwMDAwNjg2MTkgMDAwMDAgbiAKMDAwMDA3MDc0MyAwMDAwMCBuIAow" + "MDAwMDcyNzgxIDAwMDAwIG4gCjAwMDAwNzQ3MzAgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8MjA3NjJlMzEwOTRjODIwZjRi" + "MTc2OTY3MTc2MjU4YjY+PDIwNzYyZTMxMDk0YzgyMGY0YjE3Njk2NzE3NjI1OGI2Pl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBE" + "RiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyAzNSAwIFIKL1Jvb3QgMzQgMCBSCi9TaXplIDY3Cj4+CnN0" + "YXJ0eHJlZgo3Njk4OQolJUVPRgo=";

// src/result-pdf.ts
var LETTERS = ["A", "B", "C", "D", "E"];
var PAGE_W = 595.28;
var PAGE_H = 841.89;
var MARGIN = 48;
var CONTENT_W = PAGE_W - MARGIN * 2;
var TOP_Y = PAGE_H - 52;
var BOTTOM_Y = 58;
var NAVY = [0.09, 0.14, 0.25];
var BLUE = [0.11, 0.44, 0.95];
var GRAY = [0.39, 0.45, 0.56];
var GREEN = [0.09, 0.55, 0.25];
var RED = [0.8, 0.15, 0.15];
function transliterate(text) {
  return text.replace(/\u2212/g, "-").replace(/\u2192/g, "->").replace(/\u221A/g, "sqrt").replace(/\u03B8/g, "theta").replace(/\u03C0/g, "pi").replace(/\u2282/g, "subset").replace(/\u2248/g, "~").replace(/\u2264/g, "<=").replace(/\u2265/g, ">=").replace(/\u2218/g, " derajat").replace(/\u207B/g, "^-").replace(/\u00B9/g, "^1").replace(/\u2075/g, "^5").replace(/\u2076/g, "^6").replace(/\u2078/g, "^8").replace(/\s+/g, " ").trim();
}
var WINANSI = {
  "\u2026": 133,
  "\u2018": 145,
  "\u2019": 146,
  "\u201C": 147,
  "\u201D": 148,
  "\u2022": 149,
  "\u2013": 150,
  "\u2014": 151,
  "\xB0": 176,
  "\xB1": 177,
  "\xB2": 178,
  "\xB3": 179,
  "\xBD": 189,
  "\xD7": 215,
  "\xF7": 247
};
function escapePdfText(text) {
  let out = "";
  for (const ch of transliterate(text)) {
    const code = ch.codePointAt(0) ?? 63;
    if (ch === "\\" || ch === "(" || ch === ")")
      out += `\\${ch}`;
    else if (code >= 32 && code <= 126)
      out += ch;
    else if (WINANSI[ch] !== undefined)
      out += `\\${(WINANSI[ch] ?? 63).toString(8).padStart(3, "0")}`;
    else if (code >= 160 && code <= 255)
      out += `\\${code.toString(8).padStart(3, "0")}`;
    else
      out += "?";
  }
  return out;
}
function charFactor(ch) {
  if ("ilj.,:;'|! ".includes(ch))
    return 0.3;
  if ("mwMW".includes(ch))
    return 0.88;
  if (ch >= "A" && ch <= "Z")
    return 0.68;
  if (ch >= "0" && ch <= "9")
    return 0.56;
  if ("-()[]/".includes(ch))
    return 0.36;
  return 0.52;
}
function textWidth(text, size) {
  let w = 0;
  for (const ch of text)
    w += charFactor(ch) * size;
  return w;
}
function wrapText(text, size, indent) {
  const maxW = CONTENT_W - indent;
  const words = transliterate(text).split(" ").filter(Boolean);
  const lines = [];
  let current = "";
  const pushLongWord = (word) => {
    let rest = word;
    while (textWidth(rest, size) > maxW && rest.length > 1) {
      let cut = rest.length;
      while (cut > 1 && textWidth(rest.slice(0, cut), size) > maxW)
        cut -= 1;
      lines.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    return rest;
  };
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (textWidth(candidate, size) <= maxW) {
      current = candidate;
    } else {
      if (current)
        lines.push(current);
      current = textWidth(word, size) > maxW ? pushLongWord(word) : word;
    }
  }
  if (current)
    lines.push(current);
  return lines.length > 0 ? lines : [""];
}
function addWrapped(lines, text, opts = {}) {
  const size = opts.size ?? 10.5;
  const indent = opts.indent ?? 0;
  const wrapped = wrapText(text, size, indent);
  wrapped.forEach((part, i) => {
    lines.push({
      text: part,
      size,
      font: opts.font ?? "regular",
      color: opts.color ?? NAVY,
      indent,
      spaceBefore: i === 0 ? opts.spaceBefore ?? 0 : 0,
      keepWithNext: opts.keepWithNext && i === wrapped.length - 1
    });
  });
}
function fmtDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m} menit ${s} detik` : `${s} detik`;
}
function fmtDate(iso) {
  if (!iso)
    return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()))
    return "-";
  return `${d.toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Jakarta"
  })} WIB`;
}
function buildLines(data) {
  const lines = [];
  const isCpns = data.track === "cpns";
  const pct = data.maxScore ? Math.round(data.score / data.maxScore * 100) : 0;
  const snbtEstimate = data.maxScore ? Math.round(200 + 800 * (data.score / data.maxScore)) : 200;
  addWrapped(lines, "Tryout Lulus", {
    size: 12,
    font: "bold",
    color: BLUE
  });
  addWrapped(lines, "Hasil Tryout & Pembahasan", {
    size: 19,
    font: "bold",
    color: NAVY,
    spaceBefore: 9
  });
  addWrapped(lines, data.packageTitle, {
    size: 12,
    font: "bold",
    color: BLUE,
    spaceBefore: 4
  });
  addWrapped(lines, `Nama peserta: ${data.name}`, { spaceBefore: 10 });
  addWrapped(lines, `Tanggal selesai: ${fmtDate(data.submittedAt)}`);
  addWrapped(lines, `Durasi pengerjaan: ${fmtDuration(data.durationUsedSec)}`);
  addWrapped(lines, isCpns ? `Skor total: ${data.score} dari ${data.maxScore} (${pct}% dari nilai maksimal)` : `Estimasi skor SNBT: ${snbtEstimate} (skala 200-1000) \xB7 benar ${data.score} dari ${data.maxScore} soal`, { font: "bold", size: 12, spaceBefore: 8 });
  addWrapped(lines, `Benar ${data.correct} \xB7 Salah ${data.wrong} \xB7 Kosong ${data.blank} \xB7 Total ${data.review.length} soal`);
  addWrapped(lines, "Skor per subtes", {
    size: 13,
    font: "bold",
    spaceBefore: 16,
    keepWithNext: true
  });
  for (const s of data.subscores) {
    const ratio = s.maxScore ? s.score / s.maxScore : 0;
    let targetText = "";
    if (s.targetPct !== null) {
      const target = Math.ceil(s.targetPct * s.maxScore);
      targetText = ratio >= s.targetPct ? ` \xB7 indikator passing grade ${target} \u2014 melewati indikator` : ` \xB7 indikator passing grade ${target} \u2014 masih di bawah indikator`;
    }
    addWrapped(lines, `${s.name}: ${s.score}/${s.maxScore} \xB7 benar ${s.correct}/${s.total} \xB7 salah ${s.wrong} \xB7 kosong ${s.blank}${targetText}`, { indent: 12, spaceBefore: 3 });
  }
  if (isCpns) {
    const below = data.subscores.filter((s) => s.targetPct !== null && s.maxScore > 0 && s.score / s.maxScore < s.targetPct);
    addWrapped(lines, below.length === 0 ? "Semua subtes melewati indikator passing grade latihan." : `Subtes yang masih di bawah indikator passing grade latihan: ${below.map((s) => s.name).join(", ")}.`, {
      font: "bold",
      color: below.length === 0 ? GREEN : RED,
      spaceBefore: 8
    });
  }
  addWrapped(lines, "Pembahasan soal", {
    size: 13,
    font: "bold",
    spaceBefore: 18,
    keepWithNext: true
  });
  addWrapped(lines, "Setiap soal dilengkapi jawaban peserta, kunci jawaban, dan pembahasan sebagai bahan belajar di rumah.", { color: GRAY, size: 9.5 });
  data.review.forEach((r, idx) => {
    const status = r.userAnswer === null ? "KOSONG" : r.userAnswer === r.correctAnswer ? "BENAR" : "SALAH";
    addWrapped(lines, `Soal ${idx + 1} \xB7 ${r.subtest} \xB7 ${status}`, {
      font: "bold",
      size: 11,
      color: status === "BENAR" ? GREEN : status === "SALAH" ? RED : GRAY,
      spaceBefore: 14,
      keepWithNext: true
    });
    if (r.passage) {
      addWrapped(lines, `Bacaan: ${r.passage}`, {
        font: "italic",
        color: GRAY,
        size: 10,
        spaceBefore: 4
      });
    }
    addWrapped(lines, r.stem, { font: "bold", spaceBefore: 4 });
    r.options.forEach((opt, i) => {
      const marks = [];
      if (i === r.userAnswer)
        marks.push("jawabanmu");
      if (i === r.correctAnswer)
        marks.push("kunci jawaban");
      if (r.weights)
        marks.push(`bobot ${r.weights[i] ?? 0}`);
      const suffix = marks.length > 0 ? ` [${marks.join(" \xB7 ")}]` : "";
      addWrapped(lines, `${LETTERS[i] ?? ""}. ${opt}${suffix}`, {
        indent: 16,
        spaceBefore: 2,
        color: i === r.correctAnswer ? GREEN : i === r.userAnswer ? RED : NAVY,
        font: i === r.correctAnswer || i === r.userAnswer ? "bold" : "regular"
      });
    });
    const userText = r.userAnswer === null ? "Kosong (tidak dijawab)" : `${LETTERS[r.userAnswer] ?? ""}. ${r.options[r.userAnswer] ?? ""}`;
    const keyText = `${LETTERS[r.correctAnswer] ?? ""}. ${r.options[r.correctAnswer] ?? ""}`;
    addWrapped(lines, `Jawaban peserta: ${userText}`, {
      indent: 16,
      spaceBefore: 5
    });
    addWrapped(lines, `Kunci jawaban: ${keyText}`, {
      indent: 16,
      font: "bold",
      color: GREEN
    });
    addWrapped(lines, `Pembahasan: ${r.explanation}`, {
      indent: 16,
      spaceBefore: 4
    });
  });
  addWrapped(lines, "Dokumen ini adalah hasil latihan pribadi peserta di Tryout Lulus.", { color: GRAY, size: 9, spaceBefore: 18 });
  return lines;
}
function lineHeight(line) {
  return line.size * 1.38 + line.spaceBefore;
}
function paginate(lines) {
  const pages = [];
  let page = [];
  let y = TOP_Y;
  lines.forEach((line, i) => {
    const h = lineHeight(line);
    const next = lines[i + 1];
    const needNext = line.keepWithNext && next ? lineHeight(next) : 0;
    if (page.length > 0 && y - h - needNext < BOTTOM_Y) {
      pages.push(page);
      page = [];
      y = TOP_Y;
    }
    page.push(line);
    y -= h;
  });
  if (page.length > 0)
    pages.push(page);
  return pages.length > 0 ? pages : [[]];
}
var FONT_IDS = {
  regular: "F1",
  bold: "F2",
  italic: "F3"
};
function pageContent(page, pageNo, totalPages) {
  const cmds = [];
  let y = TOP_Y;
  for (const line of page) {
    y -= line.spaceBefore;
    const [r, g, b] = line.color;
    cmds.push(`BT /${FONT_IDS[line.font]} ${line.size} Tf ${r} ${g} ${b} rg ` + `${(MARGIN + line.indent).toFixed(2)} ${y.toFixed(2)} Td (${escapePdfText(line.text)}) Tj ET`);
    y -= line.size * 1.38;
  }
  const footer = `Tryout Lulus \xB7 Halaman ${pageNo} dari ${totalPages}`;
  cmds.push(`BT /F1 8.5 Tf 0.39 0.45 0.56 rg ${MARGIN} 36 Td (${escapePdfText(footer)}) Tj ET`);
  return cmds.join(`
`);
}
function base64Encode(bytes) {
  let binary = "";
  const chunk = 32768;
  for (let i = 0;i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}
function buildResultPdfBase64(data) {
  const pages = paginate(buildLines(data));
  const objects = [];
  const pageObjectIds = pages.map((_, i) => 6 + i * 2);
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] ` + `/Count ${pages.length} >>`;
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>";
  pages.forEach((page, i) => {
    const pageId = pageObjectIds[i] ?? 6;
    const contentId = pageId + 1;
    const content = pageContent(page, i + 1, pages.length);
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` + `/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> ` + `/Contents ${contentId} 0 R >>`;
    objects[contentId] = `<< /Length ${content.length} >>
stream
${content}
endstream`;
  });
  const encoder = new TextEncoder;
  let pdf = `%PDF-1.4
`;
  const offsets = [0];
  for (let id = 1;id < objects.length; id += 1) {
    offsets[id] = encoder.encode(pdf).length;
    pdf += `${id} 0 obj
${objects[id] ?? ""}
endobj
`;
  }
  const xrefAt = encoder.encode(pdf).length;
  pdf += `xref
0 ${objects.length}
0000000000 65535 f 
`;
  for (let id = 1;id < objects.length; id += 1) {
    pdf += `${String(offsets[id] ?? 0).padStart(10, "0")} 00000 n 
`;
  }
  pdf += `trailer
<< /Size ${objects.length} /Root 1 0 R >>
` + `startxref
${xrefAt}
%%EOF
`;
  return base64Encode(encoder.encode(pdf));
}

// src/actions.ts
var DEFAULT_PACKAGES = [
  {
    slug: "cpns-gratis",
    track: "cpns",
    title: "Tryout CPNS Gratis",
    description: "Simulasi mini SKD: TWK, TIU, dan TKP. Cocok untuk mengukur kemampuan awal sebelum membuka Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 1
  },
  {
    slug: "cpns-premium",
    track: "cpns",
    title: "Tryout CPNS Paket 1",
    description: "Paket 1 simulasi SKD format CAT asli: 110 soal (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 2
  },
  {
    slug: "snbt-gratis",
    track: "snbt",
    title: "Tryout SNBT Gratis",
    description: "Latihan awal Penalaran Umum, Kuantitatif, dan Literasi. Gratis untuk merasakan format soalnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 3
  },
  {
    slug: "snbt-premium",
    track: "snbt",
    title: "Tryout SNBT Lengkap",
    description: "120 soal Penalaran Umum, Kuantitatif, dan Literasi (termasuk teks bahasa Inggris) dengan pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 4
  },
  {
    slug: "akses-semua",
    track: "bundle",
    title: "Akses Semua Tryout Lulus",
    description: "Sekali bayar untuk membuka semua tryout lengkap dan menu Belajar (materi + video pembelajaran).",
    price: 50000,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 5
  },
  ...[2, 3, 4, 5].map((n) => ({
    slug: `cpns-paket-${n}`,
    track: "cpns",
    title: `Tryout CPNS Paket ${n}`,
    description: `Paket ${n} simulasi SKD format CAT asli: 110 soal baru (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.`,
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 5 + n
  }))
];
var DEFAULT_SETTINGS = {
  payment_info: [
    "Pembayaran bisa melalui QRIS Aanjutawan Store (NMID ID102326355264), bank, atau e-wallet berikut. Transfer sesuai nominal paket, lalu kirim bukti pembayaran beserta kode pesananmu ke WhatsApp admin.",
    "",
    "Bank A/n Alrahmanto:",
    "Bank BCA 0322399471",
    "Bank Jago 100990716618",
    "SeaBank 901185682746",
    "BNI 2096622981",
    "",
    "E-wallet:",
    "GoPay 082384898167 (Alrahmanto)",
    "GoPay 085159809665 (Turiyah)",
    "DANA 085805421635 (ALRAHMANTO)",
    "OVO 082384898167 (Alrahmanto)"
  ].join(`
`),
  wa_admin: "",
  announcement: ""
};
async function ensureSeed(ctx) {
  const db = ctx.db();
  const existing = await db.select().from(packages);
  const haveSlugs = new Set(existing.map((r) => r.slug));
  const missingPkgs = DEFAULT_PACKAGES.filter((pkg) => !haveSlugs.has(pkg.slug));
  if (missingPkgs.length > 0) {
    await db.insert(packages).values(missingPkgs);
  }
  const rows = await db.select().from(settings);
  const have = new Set(rows.map((r) => r.key));
  const missing = Object.entries(DEFAULT_SETTINGS).filter(([k]) => !have.has(k)).map(([key, value]) => ({ key, value }));
  if (missing.length > 0) {
    await db.insert(settings).values(missing);
  }
  const paymentRow = rows.find((r) => r.key === "payment_info");
  if (paymentRow && paymentRow.value === "Pembayaran via transfer bank / e-wallet / QRIS. Hubungi admin lewat WhatsApp untuk detail nomor tujuan, lalu kirim bukti transfer beserta kode pesananmu.") {
    await db.update(settings).set({ value: DEFAULT_SETTINGS.payment_info ?? "" }).where(eq(settings.key, "payment_info"));
  }
}
async function getSettings(ctx) {
  await ensureSeed(ctx);
  const db = ctx.db();
  const rows = await db.select().from(settings);
  const out = { ...DEFAULT_SETTINGS };
  for (const r of rows)
    out[r.key] = r.value;
  return out;
}
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function verifyAdmin(ctx, password) {
  const settings2 = await getSettings(ctx);
  if (!settings2.admin_password_hash) {
    throw new Error("Kata sandi admin belum dibuat. Pemilik situs perlu membuatnya dulu di panel admin.");
  }
  const hash = await sha256Hex(password);
  if (hash !== settings2.admin_password_hash) {
    throw new Error("Kata sandi admin salah.");
  }
}
function examMeta(slug) {
  if (slug === "akses-semua" || slug === "bundle-premium") {
    return {
      questionCount: 230,
      durationMin: 0,
      subtests: ["TWK", "TIU", "TKP", "Penalaran Umum", "Kuantitatif", "Literasi"]
    };
  }
  const exam = EXAMS[slug];
  if (!exam)
    return { questionCount: 0, durationMin: 0, subtests: [] };
  return {
    questionCount: exam.questions.length,
    durationMin: exam.durationMin,
    subtests: [...new Set(exam.questions.map((q) => q.subtest))]
  };
}
function packageView(row) {
  const meta = examMeta(row.slug);
  return {
    slug: row.slug,
    track: row.track,
    title: row.title,
    description: row.description,
    price: row.price,
    comparePrice: row.comparePrice,
    isFree: row.isFree === 1,
    active: row.active === 1,
    questionCount: meta.questionCount,
    durationMin: meta.durationMin,
    subtests: meta.subtests
  };
}
var packageSchema = object({
  slug: string2(),
  track: string2(),
  title: string2(),
  description: string2(),
  price: number2(),
  comparePrice: number2(),
  isFree: boolean2(),
  active: boolean2(),
  questionCount: number2(),
  durationMin: number2(),
  subtests: array(string2())
});
var subscoreSchema = object({
  name: string2(),
  score: number2(),
  maxScore: number2(),
  correct: number2(),
  wrong: number2(),
  blank: number2(),
  total: number2(),
  targetPct: number2().nullable()
});
function scoreExam(exam, answers) {
  const bySubtest = new Map;
  let score = 0;
  let maxScore = 0;
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  exam.questions.forEach((q, i) => {
    let sub = bySubtest.get(q.subtest);
    if (!sub) {
      sub = {
        name: q.subtest,
        score: 0,
        maxScore: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
        total: 0,
        targetPct: exam.targets?.[q.subtest] ?? null
      };
      bySubtest.set(q.subtest, sub);
    }
    sub.total += 1;
    const isCpns = exam.track === "cpns";
    const qMax = isCpns ? 5 : 1;
    sub.maxScore += qMax;
    maxScore += qMax;
    const a = answers[i] ?? null;
    if (a === null || a === undefined) {
      sub.blank += 1;
      blank += 1;
      return;
    }
    let gained = 0;
    if (q.weights) {
      gained = q.weights[a] ?? 0;
    } else if (a === q.answer) {
      gained = qMax;
    }
    sub.score += gained;
    score += gained;
    if (a === q.answer) {
      sub.correct += 1;
      correct += 1;
    } else {
      sub.wrong += 1;
      wrong += 1;
    }
  });
  return {
    score,
    maxScore,
    correct,
    wrong,
    blank,
    subscores: [...bySubtest.values()]
  };
}
function resultView(row, packageTitle = row.packageSlug) {
  const exam = EXAMS[row.packageSlug];
  const answers = JSON.parse(row.answersJson);
  const subscores = JSON.parse(row.subscoresJson);
  return {
    attemptId: row.id,
    packageSlug: row.packageSlug,
    packageTitle,
    track: row.track,
    name: row.name,
    score: row.score,
    maxScore: row.maxScore,
    correct: row.correct,
    wrong: row.wrong,
    blank: row.blank,
    durationUsedSec: row.durationUsedSec,
    submittedAt: row.submittedAt ? row.submittedAt.toISOString() : null,
    subscores,
    review: (exam?.questions ?? []).map((q, i) => ({
      subtest: q.subtest,
      passage: q.passage ?? null,
      stem: q.stem,
      options: q.options,
      userAnswer: answers[i] ?? null,
      correctAnswer: q.answer,
      weights: q.weights ?? null,
      explanation: q.explanation
    }))
  };
}
var resultSchema = object({
  attemptId: number2(),
  packageSlug: string2(),
  packageTitle: string2(),
  track: string2(),
  name: string2(),
  score: number2(),
  maxScore: number2(),
  correct: number2(),
  wrong: number2(),
  blank: number2(),
  durationUsedSec: number2(),
  submittedAt: string2().nullable(),
  subscores: array(subscoreSchema),
  review: array(object({
    subtest: string2(),
    passage: string2().nullable(),
    stem: string2(),
    options: array(string2()),
    userAnswer: number2().nullable(),
    correctAnswer: number2(),
    weights: array(number2()).nullable(),
    explanation: string2()
  }))
});
async function findPackage(ctx, slug) {
  await ensureSeed(ctx);
  const db = ctx.db();
  const rows = await db.select().from(packages).where(eq(packages.slug, slug)).limit(1);
  const row = rows[0];
  if (!row)
    throw new Error("Paket tidak ditemukan.");
  return row;
}
function unlocksFor(packageSlug) {
  if (packageSlug === "akses-semua" || packageSlug === "bundle-premium")
    return [
      "cpns-premium",
      "cpns-paket-2",
      "cpns-paket-3",
      "cpns-paket-4",
      "cpns-paket-5",
      "snbt-premium"
    ];
  return [packageSlug];
}
function normalizeWhatsapp(raw) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62"))
    digits = `0${digits.slice(2)}`;
  else if (digits.startsWith("8"))
    digits = `0${digits}`;
  return digits;
}
function validWhatsapp(raw) {
  const wa = normalizeWhatsapp(raw);
  if (!/^08\d{8,11}$/.test(wa)) {
    throw new Error("Nomor WhatsApp tidak valid. Gunakan nomor aktif, contoh 081234567890.");
  }
  return wa;
}
function sameName(a, b) {
  return a.trim().replace(/\s+/g, " ").toLowerCase() === b.trim().replace(/\s+/g, " ").toLowerCase();
}
async function participantByWhatsapp(ctx, whatsapp) {
  const db = ctx.db();
  const rows = await db.select().from(participants).where(eq(participants.whatsapp, whatsapp)).limit(1);
  return rows[0] ?? null;
}
async function participantByToken(ctx, token) {
  const clean = token.trim();
  if (!clean)
    return null;
  const db = ctx.db();
  const hash = await sha256Hex(clean);
  const sessions = await db.select().from(participantSessions).where(eq(participantSessions.tokenHash, hash)).limit(1);
  const session = sessions[0];
  if (!session)
    return null;
  const rows = await db.select().from(participants).where(eq(participants.id, session.participantId)).limit(1);
  return rows[0] ?? null;
}
async function requireParticipant(ctx, token) {
  const participant = await participantByToken(ctx, token);
  if (!participant)
    throw new Error("Sesi peserta tidak ditemukan. Daftar atau masuk lagi di menu Peserta.");
  return participant;
}
function makeSecretToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function createParticipantSession(ctx, participantId) {
  const token = makeSecretToken();
  const db = ctx.db();
  await db.insert(participantSessions).values({
    tokenHash: await sha256Hex(token),
    participantId
  });
  return token;
}
async function ordersForParticipant(ctx, participant) {
  const db = ctx.db();
  const all = await db.select().from(orders).orderBy(desc(orders.id));
  return all.filter((o) => o.participantId === participant.id || normalizeWhatsapp(o.whatsapp) === participant.whatsapp);
}
function entitlementFromOrders(orders2) {
  const unlocks = new Set;
  let member = false;
  for (const order of orders2) {
    if (order.status !== "confirmed")
      continue;
    member = true;
    for (const slug of unlocksFor(order.packageSlug))
      unlocks.add(slug);
  }
  const accessStatus = member ? "active" : orders2.some((o) => o.status === "pending") ? "pending" : "none";
  return { member, unlocks: [...unlocks], accessStatus };
}
async function attemptForOwner(ctx, attemptId, participantToken, resultToken) {
  const db = ctx.db();
  const rows = await db.select().from(attempts).where(eq(attempts.id, attemptId)).limit(1);
  const attempt = rows[0];
  if (!attempt || attempt.status !== "submitted") {
    throw new Error("Hasil tryout tidak ditemukan.");
  }
  const participant = await participantByToken(ctx, participantToken);
  const ownByAccount = participant !== null && attempt.participantId !== null && attempt.participantId === participant.id;
  const ownByToken = attempt.resultTokenHash !== null && resultToken.trim().length > 0 && await sha256Hex(resultToken.trim()) === attempt.resultTokenHash;
  if (!ownByAccount && !ownByToken) {
    throw new Error("Hasil ini hanya bisa dibuka oleh peserta yang mengerjakannya. Masuk dengan akun peserta pemilik hasil, atau buka dari riwayat di perangkat yang sama.");
  }
  return attempt;
}
async function packageTitleFor(ctx, slug) {
  const db = ctx.db();
  const rows = await db.select().from(packages).where(eq(packages.slug, slug)).limit(1);
  return rows[0]?.title ?? slug;
}
async function participantPhotoUrl(ctx, participant) {
  if (!participant.photoBlobKey)
    return null;
  try {
    return await ctx.blobs.getUrl(participant.photoBlobKey);
  } catch {
    return null;
  }
}
var participantOrderSchema = object({
  code: string2(),
  packageTitle: string2(),
  price: number2(),
  status: string2(),
  createdAt: string2()
});
var participantAttemptSchema = object({
  attemptId: number2(),
  packageSlug: string2(),
  packageTitle: string2(),
  track: string2(),
  score: number2(),
  maxScore: number2(),
  durationUsedSec: number2(),
  submittedAt: string2().nullable(),
  subscores: array(object({ name: string2(), score: number2(), maxScore: number2() }))
});
var participantViewSchema = object({
  id: number2(),
  name: string2(),
  whatsapp: string2(),
  photoUrl: string2().nullable(),
  member: boolean2(),
  accessStatus: string2(),
  unlocks: array(string2()),
  createdAt: string2(),
  orders: array(participantOrderSchema),
  attempts: array(participantAttemptSchema)
});
async function participantView(ctx, participant) {
  const db = ctx.db();
  const orders2 = await ordersForParticipant(ctx, participant);
  const entitlement = entitlementFromOrders(orders2);
  const pkgs = await db.select().from(packages);
  const titleBySlug = new Map(pkgs.map((pkg) => [pkg.slug, pkg.title]));
  const attemptRows = await db.select().from(attempts).where(eq(attempts.participantId, participant.id)).orderBy(desc(attempts.id));
  return {
    id: participant.id,
    name: participant.name,
    whatsapp: participant.whatsapp,
    photoUrl: await participantPhotoUrl(ctx, participant),
    member: entitlement.member,
    accessStatus: entitlement.accessStatus,
    unlocks: entitlement.unlocks,
    createdAt: participant.createdAt.toISOString(),
    orders: orders2.map((o) => ({
      code: o.code,
      packageTitle: o.packageTitle,
      price: o.price,
      status: o.status,
      createdAt: o.createdAt.toISOString()
    })),
    attempts: attemptRows.filter((a) => a.status === "submitted").map((a) => ({
      attemptId: a.id,
      packageSlug: a.packageSlug,
      packageTitle: titleBySlug.get(a.packageSlug) ?? a.packageSlug,
      track: a.track,
      score: a.score,
      maxScore: a.maxScore,
      durationUsedSec: a.durationUsedSec,
      submittedAt: a.submittedAt ? a.submittedAt.toISOString() : null,
      subscores: JSON.parse(a.subscoresJson).map((x) => ({
        name: x.name,
        score: x.score,
        maxScore: x.maxScore
      }))
    }))
  };
}
async function hasAccess(ctx, slug, code, participantToken = "") {
  const pkg = await findPackage(ctx, slug);
  if (pkg.isFree === 1)
    return true;
  const participant = await participantByToken(ctx, participantToken);
  if (participant) {
    const entitlement = entitlementFromOrders(await ordersForParticipant(ctx, participant));
    if (entitlement.unlocks.includes(slug))
      return true;
  }
  const clean = code.trim().toUpperCase();
  if (!clean)
    return false;
  const db = ctx.db();
  const rows = await db.select().from(orders).where(eq(orders.code, clean)).limit(1);
  const order = rows[0];
  if (!order || order.status !== "confirmed")
    return false;
  return unlocksFor(order.packageSlug).includes(slug);
}
async function isBelajarMember(ctx, codes, participantToken) {
  const participant = await participantByToken(ctx, participantToken);
  if (participant && entitlementFromOrders(await ordersForParticipant(ctx, participant)).member) {
    return true;
  }
  const db = ctx.db();
  for (const raw of codes) {
    const code = raw.trim().toUpperCase();
    if (!code)
      continue;
    const rows = await db.select().from(orders).where(eq(orders.code, code)).limit(1);
    const order = rows[0];
    if (order && order.status === "confirmed")
      return true;
  }
  return false;
}
function makeOrderCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const body = [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
  return `TL-${body}`;
}
var Actions = {
  getHome: defineAction({
    description: "Mengambil katalog paket tryout, info pembayaran, dan statistik peserta untuk halaman utama.",
    request: object({}),
    response: object({
      packages: array(packageSchema),
      paymentInfo: string2(),
      waAdmin: string2(),
      announcement: string2(),
      stats: object({
        totalAttempts: number2(),
        totalParticipants: number2()
      })
    }),
    async handler(ctx) {
      const settings2 = await getSettings(ctx);
      const db = ctx.db();
      const pkgs = await db.select().from(packages).orderBy(packages.sort);
      const submitted = await db.select().from(attempts).where(eq(attempts.status, "submitted"));
      const participants2 = new Set(submitted.map((a) => a.name.trim().toLowerCase()));
      return {
        packages: pkgs.filter((p) => p.active === 1).map(packageView),
        paymentInfo: settings2.payment_info ?? "",
        waAdmin: settings2.wa_admin ?? "",
        announcement: settings2.announcement ?? "",
        stats: {
          totalAttempts: submitted.length,
          totalParticipants: participants2.size
        }
      };
    }
  }),
  registerParticipant: defineAction({
    description: "Peserta daftar atau masuk dengan nama dan nomor WhatsApp; nomor baru otomatis terdaftar, nomor lama langsung masuk.",
    request: object({
      name: string2().trim().min(1, "Isi nama dulu.").max(60),
      whatsapp: string2().trim().min(9, "Nomor WhatsApp tidak valid.").max(20)
    }),
    response: object({
      token: string2(),
      created: boolean2(),
      participant: participantViewSchema
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const whatsapp = validWhatsapp(args.whatsapp);
      const db = ctx.db();
      let participant = await participantByWhatsapp(ctx, whatsapp);
      let created = false;
      if (participant) {
        if (!sameName(participant.name, args.name)) {
          throw new Error("Nomor WhatsApp ini sudah terdaftar dengan nama lain. Masukkan nama sesuai pendaftaran, atau hubungi admin bila lupa.");
        }
      } else {
        const inserted = await db.insert(participants).values({ name: args.name.trim(), whatsapp }).returning();
        participant = inserted[0] ?? null;
        created = true;
        if (!participant)
          throw new Error("Gagal mendaftarkan peserta.");
      }
      const token = await createParticipantSession(ctx, participant.id);
      ctx.invalidateQueries();
      return { token, created, participant: await participantView(ctx, participant) };
    }
  }),
  getParticipant: defineAction({
    description: "Mengambil profil peserta yang sedang masuk: foto, status Akses Semua, pesanan, dan riwayat tryout.",
    request: object({ token: string2().min(1).max(200) }),
    response: object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      return { participant: await participantView(ctx, participant) };
    }
  }),
  updateParticipantName: defineAction({
    description: "Peserta mengubah nama tampilannya.",
    request: object({
      token: string2().min(1).max(200),
      name: string2().trim().min(1, "Isi nama dulu.").max(60)
    }),
    response: object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      const db = ctx.db();
      const updated = await db.update(participants).set({ name: args.name.trim(), updatedAt: new Date }).where(eq(participants.id, participant.id)).returning();
      const row = updated[0];
      if (!row)
        throw new Error("Gagal mengubah nama.");
      ctx.invalidateQueries();
      return { participant: await participantView(ctx, row) };
    }
  }),
  updateParticipantPhoto: defineAction({
    description: "Peserta mengganti foto profilnya.",
    request: object({
      token: string2().min(1).max(200),
      dataBase64: string2().min(1).max(3000000),
      mimeType: string2().max(50)
    }),
    response: object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      const allowed = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp"
      };
      const ext = allowed[args.mimeType];
      if (!ext)
        throw new Error("Foto harus berupa JPG, PNG, atau WebP.");
      let bytes;
      try {
        const binary = atob(args.dataBase64);
        bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
      } catch {
        throw new Error("Foto tidak terbaca. Coba pilih foto lain.");
      }
      if (bytes.length === 0 || bytes.length > 2000000) {
        throw new Error("Ukuran foto terlalu besar. Pilih foto lain ya.");
      }
      const isJpeg = bytes[0] === 255 && bytes[1] === 216;
      const isPng = bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71;
      const isWebp = bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70;
      if (args.mimeType === "image/jpeg" && !isJpeg || args.mimeType === "image/png" && !isPng || args.mimeType === "image/webp" && !isWebp) {
        throw new Error("File itu bukan foto yang valid. Pilih foto JPG, PNG, atau WebP.");
      }
      const key = `participants/${participant.id}/photo-${Date.now()}.${ext}`;
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      const db = ctx.db();
      const updated = await db.update(participants).set({ photoBlobKey: key, updatedAt: new Date }).where(eq(participants.id, participant.id)).returning();
      const row = updated[0];
      if (!row)
        throw new Error("Gagal menyimpan foto.");
      if (participant.photoBlobKey && participant.photoBlobKey !== key) {
        try {
          await ctx.blobs.delete(participant.photoBlobKey);
        } catch {}
      }
      ctx.invalidateQueries();
      return { participant: await participantView(ctx, row) };
    }
  }),
  removeParticipantPhoto: defineAction({
    description: "Peserta menghapus foto profilnya.",
    request: object({ token: string2().min(1).max(200) }),
    response: object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      const db = ctx.db();
      const updated = await db.update(participants).set({ photoBlobKey: null, updatedAt: new Date }).where(eq(participants.id, participant.id)).returning();
      const row = updated[0];
      if (!row)
        throw new Error("Gagal menghapus foto.");
      if (participant.photoBlobKey) {
        try {
          await ctx.blobs.delete(participant.photoBlobKey);
        } catch {}
      }
      ctx.invalidateQueries();
      return { participant: await participantView(ctx, row) };
    }
  }),
  logoutParticipant: defineAction({
    description: "Peserta keluar dari akunnya di perangkat ini.",
    request: object({ token: string2().min(1).max(200) }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const db = ctx.db();
      await db.delete(participantSessions).where(eq(participantSessions.tokenHash, await sha256Hex(args.token.trim())));
      return { ok: true };
    }
  }),
  getRanking: defineAction({
    description: "Mengambil papan peringkat (skor terbaik per peserta) untuk satu paket tryout.",
    request: object({ packageSlug: string2().min(1).max(60) }),
    response: object({
      entries: array(object({
        rank: number2(),
        name: string2(),
        photoUrl: string2().nullable(),
        score: number2(),
        maxScore: number2(),
        durationUsedSec: number2(),
        submittedAt: string2().nullable()
      })),
      totalParticipants: number2()
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const db = ctx.db();
      const rows = await db.select().from(attempts).where(eq(attempts.packageSlug, args.packageSlug));
      const submitted = rows.filter((r) => r.status === "submitted").sort((a, b) => b.score - a.score || a.durationUsedSec - b.durationUsedSec);
      const seen = new Set;
      const best = [];
      for (const r of submitted) {
        const key = r.name.trim().toLowerCase();
        if (seen.has(key))
          continue;
        seen.add(key);
        best.push(r);
      }
      const participantRows = await db.select().from(participants);
      const photoByParticipant = new Map;
      for (const participant of participantRows) {
        photoByParticipant.set(participant.id, await participantPhotoUrl(ctx, participant));
      }
      return {
        entries: best.slice(0, 50).map((r, i) => ({
          rank: i + 1,
          name: r.name,
          photoUrl: r.participantId ? photoByParticipant.get(r.participantId) ?? null : null,
          score: r.score,
          maxScore: r.maxScore,
          durationUsedSec: r.durationUsedSec,
          submittedAt: r.submittedAt ? r.submittedAt.toISOString() : null
        })),
        totalParticipants: best.length
      };
    }
  }),
  startAttempt: defineAction({
    description: "Memulai sesi tryout: memvalidasi akses paket dan mengirim soal tanpa kunci jawaban.",
    request: object({
      packageSlug: string2().min(1).max(60),
      name: string2().trim().min(1, "Isi nama peserta dulu.").max(60),
      accessCode: string2().max(30).default(""),
      participantToken: string2().max(200).default("")
    }),
    response: object({
      attemptId: number2(),
      resultToken: string2(),
      packageSlug: string2(),
      packageTitle: string2(),
      track: string2(),
      durationMin: number2(),
      questions: array(object({
        subtest: string2(),
        passage: string2().nullable(),
        stem: string2(),
        options: array(string2())
      }))
    }),
    async handler(ctx, args) {
      const pkg = await findPackage(ctx, args.packageSlug);
      if (pkg.active !== 1)
        throw new Error("Paket ini sedang tidak aktif.");
      const exam = EXAMS[args.packageSlug];
      if (!exam)
        throw new Error("Paket ini bukan paket soal langsung.");
      const participant = await participantByToken(ctx, args.participantToken);
      const allowed = await hasAccess(ctx, args.packageSlug, args.accessCode, args.participantToken);
      if (!allowed) {
        throw new Error("Tryout lengkap belum terbuka. Buka Akses Semua sekali bayar, lalu tunggu konfirmasi admin.");
      }
      const db = ctx.db();
      const resultToken = makeSecretToken();
      const inserted = await db.insert(attempts).values({
        packageId: pkg.id,
        packageSlug: pkg.slug,
        participantId: participant?.id ?? null,
        resultTokenHash: await sha256Hex(resultToken),
        track: exam.track,
        name: participant?.name ?? args.name.trim()
      }).returning({ id: attempts.id });
      const row = inserted[0];
      if (!row)
        throw new Error("Gagal memulai tryout.");
      return {
        attemptId: row.id,
        resultToken,
        packageSlug: pkg.slug,
        packageTitle: pkg.title,
        track: exam.track,
        durationMin: exam.durationMin,
        questions: exam.questions.map((q) => ({
          subtest: q.subtest,
          passage: q.passage ?? null,
          stem: q.stem,
          options: q.options
        }))
      };
    }
  }),
  submitAttempt: defineAction({
    description: "Mengirim jawaban tryout, menghitung skor di server, dan mengembalikan hasil beserta pembahasan.",
    request: object({
      attemptId: number2().int().positive(),
      resultToken: string2().max(200).default(""),
      answers: array(number2().int().min(0).max(4).nullable()).max(200)
    }),
    response: resultSchema,
    async handler(ctx, args) {
      const db = ctx.db();
      const rows = await db.select().from(attempts).where(eq(attempts.id, args.attemptId)).limit(1);
      const attempt = rows[0];
      if (!attempt)
        throw new Error("Sesi tryout tidak ditemukan.");
      if (attempt.resultTokenHash !== null && await sha256Hex(args.resultToken.trim()) !== attempt.resultTokenHash) {
        throw new Error("Sesi tryout ini bukan milikmu.");
      }
      if (attempt.status === "submitted") {
        return resultView(attempt, await packageTitleFor(ctx, attempt.packageSlug));
      }
      const exam = EXAMS[attempt.packageSlug];
      if (!exam)
        throw new Error("Paket soal tidak ditemukan.");
      const answers = exam.questions.map((_, i) => args.answers[i] ?? null);
      const scored = scoreExam(exam, answers);
      const elapsedSec = Math.floor((Date.now() - attempt.startedAt.getTime()) / 1000);
      const durationUsedSec = Math.max(0, Math.min(elapsedSec, exam.durationMin * 60));
      const updated = await db.update(attempts).set({
        answersJson: JSON.stringify(answers),
        score: scored.score,
        maxScore: scored.maxScore,
        correct: scored.correct,
        wrong: scored.wrong,
        blank: scored.blank,
        subscoresJson: JSON.stringify(scored.subscores),
        durationUsedSec,
        status: "submitted",
        submittedAt: new Date
      }).where(eq(attempts.id, attempt.id)).returning();
      const row = updated[0];
      if (!row)
        throw new Error("Gagal menyimpan hasil.");
      ctx.invalidateQueries();
      return resultView(row, await packageTitleFor(ctx, row.packageSlug));
    }
  }),
  getResult: defineAction({
    description: "Mengambil hasil dan pembahasan tryout milik peserta yang login atau pemegang token hasil sesi tersebut.",
    request: object({
      attemptId: number2().int().positive(),
      participantToken: string2().max(200).default(""),
      resultToken: string2().max(200).default("")
    }),
    response: resultSchema,
    async handler(ctx, args) {
      const attempt = await attemptForOwner(ctx, args.attemptId, args.participantToken, args.resultToken);
      return resultView(attempt, await packageTitleFor(ctx, attempt.packageSlug));
    }
  }),
  downloadResultPdf: defineAction({
    description: "Membuat PDF hasil tryout (skor, jawaban, kunci, dan pembahasan) untuk diunduh peserta pemilik hasil tersebut.",
    request: object({
      attemptId: number2().int().positive(),
      participantToken: string2().max(200).default(""),
      resultToken: string2().max(200).default("")
    }),
    response: object({
      filename: string2(),
      dataBase64: string2()
    }),
    async handler(ctx, args) {
      const attempt = await attemptForOwner(ctx, args.attemptId, args.participantToken, args.resultToken);
      const view = resultView(attempt, await packageTitleFor(ctx, attempt.packageSlug));
      const safeName = view.name.normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 40) || "Peserta";
      return {
        filename: `Hasil-${view.packageSlug}-${safeName}.pdf`,
        dataBase64: buildResultPdfBase64(view)
      };
    }
  }),
  createOrder: defineAction({
    description: "Membuat pesanan Akses Semua sekali bayar dan mengembalikan kode pesanan beserta info pembayaran.",
    request: object({
      packageSlug: string2().min(1).max(60),
      name: string2().trim().min(1, "Isi nama dulu.").max(60),
      whatsapp: string2().trim().min(9, "Nomor WhatsApp tidak valid.").max(20),
      participantToken: string2().max(200).default("")
    }),
    response: object({
      code: string2(),
      packageTitle: string2(),
      price: number2(),
      paymentInfo: string2(),
      waAdmin: string2(),
      participantToken: string2().nullable()
    }),
    async handler(ctx, args) {
      const pkg = await findPackage(ctx, args.packageSlug);
      if (pkg.slug !== "akses-semua") {
        throw new Error("Sekarang cukup satu pembayaran Akses Semua untuk membuka semuanya.");
      }
      if (pkg.active !== 1)
        throw new Error("Akses Semua sedang tidak aktif.");
      const settings2 = await getSettings(ctx);
      const db = ctx.db();
      const whatsapp = validWhatsapp(args.whatsapp);
      let participant = await participantByToken(ctx, args.participantToken);
      let newToken = null;
      if (!participant) {
        participant = await participantByWhatsapp(ctx, whatsapp);
        if (participant && !sameName(participant.name, args.name)) {
          throw new Error("Nomor WhatsApp ini sudah terdaftar dengan nama lain. Masuk dulu di menu Peserta, atau hubungi admin bila lupa.");
        }
        if (!participant) {
          const inserted = await db.insert(participants).values({ name: args.name.trim(), whatsapp }).returning();
          participant = inserted[0] ?? null;
          if (!participant)
            throw new Error("Gagal mendaftarkan peserta.");
        }
        newToken = await createParticipantSession(ctx, participant.id);
      }
      const existingOrders = await ordersForParticipant(ctx, participant);
      if (entitlementFromOrders(existingOrders).unlocks.length >= 2) {
        throw new Error("Akses Semua kamu sudah aktif, tidak perlu membayar lagi.");
      }
      let code = makeOrderCode();
      for (let attempt = 0;attempt < 5; attempt++) {
        const clash = await db.select().from(orders).where(eq(orders.code, code)).limit(1);
        if (clash.length === 0)
          break;
        code = makeOrderCode();
      }
      await db.insert(orders).values({
        code,
        packageId: pkg.id,
        packageSlug: pkg.slug,
        packageTitle: pkg.title,
        participantId: participant.id,
        name: participant.name,
        whatsapp: participant.whatsapp,
        price: pkg.price
      });
      ctx.invalidateQueries();
      return {
        code,
        packageTitle: pkg.title,
        price: pkg.price,
        paymentInfo: settings2.payment_info ?? "",
        waAdmin: settings2.wa_admin ?? "",
        participantToken: newToken
      };
    }
  }),
  checkAccess: defineAction({
    description: "Memeriksa status kode akses pesanan dan paket apa saja yang terbuka olehnya.",
    request: object({ code: string2().trim().min(1).max(30) }),
    response: object({
      found: boolean2(),
      status: string2(),
      packageTitle: string2(),
      unlocks: array(string2())
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const db = ctx.db();
      const rows = await db.select().from(orders).where(eq(orders.code, args.code.trim().toUpperCase())).limit(1);
      const order = rows[0];
      if (!order) {
        return { found: false, status: "not_found", packageTitle: "", unlocks: [] };
      }
      return {
        found: true,
        status: order.status,
        packageTitle: order.packageTitle,
        unlocks: order.status === "confirmed" ? unlocksFor(order.packageSlug) : []
      };
    }
  }),
  getBelajar: defineAction({
    description: "Mengambil menu Belajar: daftar topik per subtes untuk semua pengunjung; materi lengkap dan video pembelajaran hanya untuk peserta Akses Semua yang terkonfirmasi.",
    request: object({
      codes: array(string2().trim().max(30)).max(10).default([]),
      participantToken: string2().max(200).default("")
    }),
    response: object({
      member: boolean2(),
      materiPdf: object({
        title: string2(),
        description: string2(),
        available: boolean2()
      }),
      pages: array(object({
        id: string2(),
        track: string2(),
        title: string2(),
        subtitle: string2(),
        info: array(object({ label: string2(), value: string2() })),
        intro: string2(),
        tips: array(string2()),
        topics: array(string2()),
        sections: array(object({
          heading: string2(),
          body: string2(),
          points: array(string2()),
          sync: string2(),
          traps: array(string2()),
          examples: array(object({
            question: string2(),
            options: array(string2()),
            answerIndex: number2(),
            explanation: string2()
          }))
        })),
        syncNote: string2(),
        sectionCount: number2(),
        exampleCount: number2(),
        videoCount: number2(),
        related: array(object({
          slug: string2(),
          subtest: string2(),
          questionCount: number2()
        })),
        videos: array(object({
          title: string2(),
          channel: string2(),
          url: string2(),
          embedId: string2(),
          topic: string2(),
          note: string2().nullable()
        })),
        links: array(object({ label: string2(), url: string2() })),
        aiVideo: object({
          sectionTitle: string2(),
          title: string2(),
          description: string2(),
          clips: array(object({ key: string2(), label: string2() }))
        }).nullable()
      }))
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const member = await isBelajarMember(ctx, args.codes, args.participantToken);
      const PAGE_SUBTEST = {
        twk: "TWK",
        tiu: "TIU",
        tkp: "TKP",
        pu: "Penalaran Umum",
        pk: "Kuantitatif",
        pm: "Kuantitatif",
        "lit-bi": "Literasi",
        "lit-bing": "Literasi",
        ppu: "Literasi",
        pbm: "Literasi"
      };
      const relatedFor = (pageId, track) => {
        const subtest = PAGE_SUBTEST[pageId];
        if (!subtest)
          return [];
        const slugs = track === "cpns" ? ["cpns-gratis", "cpns-premium"] : ["snbt-gratis", "snbt-premium"];
        return slugs.map((slug) => ({
          slug,
          subtest,
          questionCount: (EXAMS[slug]?.questions ?? []).filter((q) => q.subtest === subtest).length
        }));
      };
      return {
        member,
        materiPdf: {
          title: "Materi Lengkap (PDF)",
          description: "30 halaman A4 berisi materi TWK, TIU, TKP, semua subtes SNBT, info Formasi CPNS 2026, dan daftar video belajar. Simpan untuk belajar di rumah.",
          available: member
        },
        pages: BELAJAR_PAGES.map((page) => {
          const open = member || page.id === "sumber-resmi";
          const aiVideo = BELAJAR_AI_VIDEOS[page.id];
          return {
            id: page.id,
            track: page.track,
            title: page.title,
            subtitle: page.subtitle,
            info: page.info,
            intro: open ? page.intro : "",
            tips: open ? page.tips : [],
            topics: page.topics,
            sections: open ? (page.sections ?? []).map((sec) => ({
              heading: sec.heading,
              body: sec.body,
              points: sec.points,
              sync: sec.sync,
              traps: sec.traps ?? [],
              examples: sec.examples ?? []
            })) : [],
            syncNote: page.syncNote ?? "",
            sectionCount: (page.sections ?? []).length,
            exampleCount: (page.sections ?? []).reduce((n, sec) => n + (sec.examples?.length ?? 0), 0),
            videoCount: page.videos.length,
            related: relatedFor(page.id, page.track),
            videos: open ? page.videos.map((v) => ({ ...v, note: v.note ?? null })) : [],
            links: open ? page.links : [],
            aiVideo: aiVideo ? {
              sectionTitle: aiVideo.sectionTitle,
              title: aiVideo.title,
              description: aiVideo.description,
              clips: open ? aiVideo.clips : []
            } : null
          };
        })
      };
    }
  }),
  downloadMateriPdf: defineAction({
    description: "Mengunduh PDF Materi Lengkap Tryout Lulus untuk peserta Akses Semua yang terkonfirmasi.",
    request: object({
      codes: array(string2().trim().max(30)).max(10).default([]),
      participantToken: string2().max(200).default("")
    }),
    response: object({
      filename: string2(),
      dataBase64: string2()
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const member = await isBelajarMember(ctx, args.codes, args.participantToken);
      if (!member) {
        throw new Error("PDF Materi Lengkap khusus peserta Akses Semua. Aktifkan akses dulu untuk mengunduhnya.");
      }
      return {
        filename: MATERI_PDF_FILENAME,
        dataBase64: MATERI_PDF_BASE64
      };
    }
  }),
  adminPreviewQuestions: defineAction({
    description: "Admin membuka dan melihat semua soal satu paket (gratis maupun lengkap) beserta kunci dan pembahasannya, tanpa perlu membeli.",
    request: object({
      password: string2().min(1).max(100),
      packageSlug: string2().min(1).max(60)
    }),
    response: object({
      packageSlug: string2(),
      questions: array(object({
        subtest: string2(),
        passage: string2().nullable(),
        stem: string2(),
        options: array(string2()),
        answer: number2(),
        weights: array(number2()).nullable(),
        explanation: string2()
      }))
    }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const exam = EXAMS[args.packageSlug];
      if (!exam)
        throw new Error("Paket soal tidak ditemukan.");
      return {
        packageSlug: args.packageSlug,
        questions: exam.questions.map((q) => ({
          subtest: q.subtest,
          passage: q.passage ?? null,
          stem: q.stem,
          options: q.options,
          answer: q.answer,
          weights: q.weights ?? null,
          explanation: q.explanation
        }))
      };
    }
  }),
  adminStatus: defineAction({
    description: "Memeriksa apakah kata sandi admin sudah dibuat oleh pemilik situs.",
    request: object({}),
    response: object({ configured: boolean2() }),
    async handler(ctx) {
      const settings2 = await getSettings(ctx);
      return { configured: Boolean(settings2.admin_password_hash) };
    }
  }),
  adminSetup: defineAction({
    description: "Pemilik situs membuat kata sandi admin pertama kali; hanya bisa dilakukan sekali sebelum kata sandi ada.",
    request: object({
      password: string2().min(6, "Kata sandi minimal 6 karakter.").max(100)
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const settings2 = await getSettings(ctx);
      if (settings2.admin_password_hash) {
        throw new Error("Kata sandi admin sudah dibuat. Masuk dengan kata sandi tersebut.");
      }
      const db = ctx.db();
      const hash = await sha256Hex(args.password);
      await db.insert(settings).values({ key: "admin_password_hash", value: hash }).onConflictDoUpdate({
        target: settings.key,
        set: { value: hash }
      });
      return { ok: true };
    }
  }),
  adminLogin: defineAction({
    description: "Memverifikasi kata sandi admin.",
    request: object({ password: string2().min(1).max(100) }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      return { ok: true };
    }
  }),
  adminGet: defineAction({
    description: "Mengambil data panel admin: paket Akses Semua, pesanan, peserta terdaftar, hasil tryout, dan pengaturan.",
    request: object({ password: string2().min(1).max(100) }),
    response: object({
      packages: array(packageSchema),
      orders: array(object({
        id: number2(),
        code: string2(),
        packageTitle: string2(),
        name: string2(),
        whatsapp: string2(),
        price: number2(),
        status: string2(),
        createdAt: string2()
      })),
      participants: array(object({
        id: number2(),
        name: string2(),
        whatsapp: string2(),
        photoUrl: string2().nullable(),
        accessStatus: string2(),
        attemptCount: number2(),
        createdAt: string2()
      })),
      attempts: array(object({
        id: number2(),
        packageSlug: string2(),
        name: string2(),
        score: number2(),
        maxScore: number2(),
        durationUsedSec: number2(),
        submittedAt: string2().nullable()
      })),
      stats: object({
        revenue: number2(),
        ordersPending: number2(),
        ordersConfirmed: number2(),
        totalAttempts: number2(),
        totalParticipants: number2(),
        registeredParticipants: number2()
      }),
      settings: object({
        paymentInfo: string2(),
        waAdmin: string2(),
        announcement: string2()
      })
    }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const settings2 = await getSettings(ctx);
      const db = ctx.db();
      const pkgs = await db.select().from(packages).orderBy(packages.sort);
      const orders2 = await db.select().from(orders).orderBy(desc(orders.id));
      const attempts2 = await db.select().from(attempts).orderBy(desc(attempts.id)).limit(100);
      const submitted = attempts2.filter((a) => a.status === "submitted");
      const allSubmitted = await db.select().from(attempts).where(eq(attempts.status, "submitted"));
      const participantRows = await db.select().from(participants).orderBy(desc(participants.id));
      const participants2 = [];
      for (const participant of participantRows) {
        const participantOrders = orders2.filter((o) => o.participantId === participant.id || normalizeWhatsapp(o.whatsapp) === participant.whatsapp);
        participants2.push({
          id: participant.id,
          name: participant.name,
          whatsapp: participant.whatsapp,
          photoUrl: await participantPhotoUrl(ctx, participant),
          accessStatus: entitlementFromOrders(participantOrders).accessStatus,
          attemptCount: allSubmitted.filter((a) => a.participantId === participant.id).length,
          createdAt: participant.createdAt.toISOString()
        });
      }
      return {
        packages: pkgs.map(packageView),
        orders: orders2.map((o) => ({
          id: o.id,
          code: o.code,
          packageTitle: o.packageTitle,
          name: o.name,
          whatsapp: o.whatsapp,
          price: o.price,
          status: o.status,
          createdAt: o.createdAt.toISOString()
        })),
        participants: participants2,
        attempts: submitted.map((a) => ({
          id: a.id,
          packageSlug: a.packageSlug,
          name: a.name,
          score: a.score,
          maxScore: a.maxScore,
          durationUsedSec: a.durationUsedSec,
          submittedAt: a.submittedAt ? a.submittedAt.toISOString() : null
        })),
        stats: {
          revenue: orders2.filter((o) => o.status === "confirmed").reduce((sum, o) => sum + o.price, 0),
          ordersPending: orders2.filter((o) => o.status === "pending").length,
          ordersConfirmed: orders2.filter((o) => o.status === "confirmed").length,
          totalAttempts: allSubmitted.length,
          totalParticipants: new Set(allSubmitted.map((a) => a.name.trim().toLowerCase())).size,
          registeredParticipants: participantRows.length
        },
        settings: {
          paymentInfo: settings2.payment_info ?? "",
          waAdmin: settings2.wa_admin ?? "",
          announcement: settings2.announcement ?? ""
        }
      };
    }
  }),
  adminUpdatePackage: defineAction({
    description: "Admin mengubah nama, deskripsi, harga, harga coret, dan status aktif sebuah paket.",
    request: object({
      password: string2().min(1).max(100),
      slug: string2().min(1).max(60),
      title: string2().trim().min(1).max(80),
      description: string2().trim().min(1).max(300),
      price: number2().int().min(0).max(1e8),
      comparePrice: number2().int().min(0).max(1e8),
      active: boolean2()
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const pkg = await findPackage(ctx, args.slug);
      const db = ctx.db();
      await db.update(packages).set({
        title: args.title,
        description: args.description,
        price: pkg.isFree === 1 ? 0 : args.price,
        comparePrice: args.comparePrice,
        active: args.active ? 1 : 0
      }).where(eq(packages.slug, args.slug));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminUpdateSettings: defineAction({
    description: "Admin mengubah info pembayaran, nomor WhatsApp admin, dan pengumuman halaman utama.",
    request: object({
      password: string2().min(1).max(100),
      paymentInfo: string2().trim().max(1000),
      waAdmin: string2().trim().max(20),
      announcement: string2().trim().max(300)
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      await ensureSeed(ctx);
      const db = ctx.db();
      const pairs = [
        ["payment_info", args.paymentInfo],
        ["wa_admin", args.waAdmin],
        ["announcement", args.announcement]
      ];
      for (const [key, value] of pairs) {
        await db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value } });
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminOrderAction: defineAction({
    description: "Admin mengonfirmasi, menolak, atau menghapus pesanan paket.",
    request: object({
      password: string2().min(1).max(100),
      orderId: number2().int().positive(),
      action: _enum(["confirm", "reject", "delete"])
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const db = ctx.db();
      if (args.action === "delete") {
        await db.delete(orders).where(eq(orders.id, args.orderId));
      } else {
        await db.update(orders).set({
          status: args.action === "confirm" ? "confirmed" : "rejected",
          confirmedAt: args.action === "confirm" ? new Date : null
        }).where(eq(orders.id, args.orderId));
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminDeleteAttempt: defineAction({
    description: "Admin menghapus satu hasil tryout peserta (misalnya dari ranking).",
    request: object({
      password: string2().min(1).max(100),
      attemptId: number2().int().positive()
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const db = ctx.db();
      await db.delete(attempts).where(eq(attempts.id, args.attemptId));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminChangePassword: defineAction({
    description: "Admin mengganti kata sandi panel admin.",
    request: object({
      password: string2().min(1).max(100),
      newPassword: string2().min(6, "Kata sandi baru minimal 6 karakter.").max(100)
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const db = ctx.db();
      const hash = await sha256Hex(args.newPassword);
      await db.insert(settings).values({ key: "admin_password_hash", value: hash }).onConflictDoUpdate({
        target: settings.key,
        set: { value: hash }
      });
      return { ok: true };
    }
  })
};
export {
  Actions
};
