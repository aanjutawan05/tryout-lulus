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

// src/belajar.ts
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
  page.sections = SECTIONS[page.id] ?? [];
  page.syncNote = SYNC_NOTES[page.id] ?? "";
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
function resultView(row) {
  const exam = EXAMS[row.packageSlug];
  const answers = JSON.parse(row.answersJson);
  const subscores = JSON.parse(row.subscoresJson);
  return {
    attemptId: row.id,
    packageSlug: row.packageSlug,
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
async function createParticipantSession(ctx, participantId) {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const token = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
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
      const inserted = await db.insert(attempts).values({
        packageId: pkg.id,
        packageSlug: pkg.slug,
        participantId: participant?.id ?? null,
        track: exam.track,
        name: participant?.name ?? args.name.trim()
      }).returning({ id: attempts.id });
      const row = inserted[0];
      if (!row)
        throw new Error("Gagal memulai tryout.");
      return {
        attemptId: row.id,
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
      answers: array(number2().int().min(0).max(4).nullable()).max(200)
    }),
    response: resultSchema,
    async handler(ctx, args) {
      const db = ctx.db();
      const rows = await db.select().from(attempts).where(eq(attempts.id, args.attemptId)).limit(1);
      const attempt = rows[0];
      if (!attempt)
        throw new Error("Sesi tryout tidak ditemukan.");
      if (attempt.status === "submitted")
        return resultView(attempt);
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
      return resultView(row);
    }
  }),
  getResult: defineAction({
    description: "Mengambil hasil dan pembahasan dari sesi tryout yang sudah terkirim.",
    request: object({ attemptId: number2().int().positive() }),
    response: resultSchema,
    async handler(ctx, args) {
      const db = ctx.db();
      const rows = await db.select().from(attempts).where(eq(attempts.id, args.attemptId)).limit(1);
      const attempt = rows[0];
      if (!attempt || attempt.status !== "submitted") {
        throw new Error("Hasil tryout tidak ditemukan.");
      }
      return resultView(attempt);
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
          sync: string2()
        })),
        syncNote: string2(),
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
        links: array(object({ label: string2(), url: string2() }))
      }))
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const db = ctx.db();
      let member = false;
      const participant = await participantByToken(ctx, args.participantToken);
      if (participant) {
        member = entitlementFromOrders(await ordersForParticipant(ctx, participant)).member;
      }
      for (const raw of args.codes) {
        const code = raw.trim().toUpperCase();
        if (!code)
          continue;
        const rows = await db.select().from(orders).where(eq(orders.code, code)).limit(1);
        const order = rows[0];
        if (order && order.status === "confirmed") {
          member = true;
          break;
        }
      }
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
        pages: BELAJAR_PAGES.map((page) => {
          const open = member || page.id === "sumber-resmi";
          return {
            id: page.id,
            track: page.track,
            title: page.title,
            subtitle: page.subtitle,
            info: page.info,
            intro: open ? page.intro : "",
            tips: open ? page.tips : [],
            topics: page.topics,
            sections: open ? page.sections ?? [] : [],
            syncNote: page.syncNote ?? "",
            videoCount: page.videos.length,
            related: relatedFor(page.id, page.track),
            videos: open ? page.videos.map((v) => ({ ...v, note: v.note ?? null })) : [],
            links: open ? page.links : []
          };
        })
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
