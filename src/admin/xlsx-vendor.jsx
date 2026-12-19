// Bundled helpers for reading .docx/.zip and writing .xlsx files (JSZip, file-saver, write-excel-file), kept as built.
import { n, o as o_1 } from "../main.jsx";
function lt(e) {
    throw new Error(`Could not dynamically require "${e}". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.`);
}
const An = {
    exports: {}
};
((e, r)=>{
    ((t)=>{
        e.exports = t();
    })(()=>(function t(h, l, o) {
            function s(g, x) {
                if (!l[g]) {
                    if (!h[g]) {
                        const c = typeof lt === "function" && lt;
                        if (!x && c) {
                            return c(g, true);
                        }
                        if (i) {
                            return i(g, true);
                        }
                        const d = new Error(`Cannot find module '${g}'`);
                        d.code = "MODULE_NOT_FOUND";
                        throw d;
                    }
                    const a = l[g] = {
                        exports: {}
                    };
                    h[g][0].call(a.exports, function(b) {
                        const f = h[g][1][b];
                        return s(f || b);
                    }, a, a.exports, t, h, l, o);
                }
                return l[g].exports;
            }
            var i = typeof lt === "function" && lt;
            for(let m = 0; m < o.length; m++){
                s(o[m]);
            }
            return s;
        })({
            1: [
                function(t, h, l) {
                    const o = t("./utils");
                    const s = t("./support");
                    const i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
                    l.encode = function(m) {
                        let g;
                        let x;
                        let c;
                        let d;
                        let a;
                        let b;
                        let f;
                        const v = [];
                        for(let y = 0, k = m.length, _ = k, A = o.getTypeOf(m) !== "string"; y < m.length;){
                            _ = k - y;
                            c = A ? (g = m[y++], x = y < k ? m[y++] : 0, y < k ? m[y++] : 0) : (g = m.charCodeAt(y++), x = y < k ? m.charCodeAt(y++) : 0, y < k ? m.charCodeAt(y++) : 0);
                            d = g >> 2;
                            a = (3 & g) << 4 | x >> 4;
                            b = _ > 1 ? (15 & x) << 2 | c >> 6 : 64;
                            f = _ > 2 ? 63 & c : 64;
                            v.push(i.charAt(d) + i.charAt(a) + i.charAt(b) + i.charAt(f));
                        }
                        return v.join("");
                    };
                    l.decode = function(m) {
                        let g;
                        let x;
                        let c;
                        let d;
                        let a;
                        let b;
                        let f = 0;
                        let v = 0;
                        const y = "data:";
                        if (m.substr(0, y.length) === y) {
                            throw new Error("Invalid base64 input, it looks like a data url.");
                        }
                        let k;
                        let _ = 3 * (m = m.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
                        if (m.charAt(m.length - 1) === i.charAt(64)) {
                            _--;
                        }
                        if (m.charAt(m.length - 2) === i.charAt(64)) {
                            _--;
                        }
                        if (_ % 1 != 0) {
                            throw new Error("Invalid base64 input, bad content length.");
                        }
                        for(k = s.uint8array ? new Uint8Array(0 | _) : new Array(0 | _); f < m.length;){
                            g = i.indexOf(m.charAt(f++)) << 2 | (d = i.indexOf(m.charAt(f++))) >> 4;
                            x = (15 & d) << 4 | (a = i.indexOf(m.charAt(f++))) >> 2;
                            c = (3 & a) << 6 | (b = i.indexOf(m.charAt(f++)));
                            k[v++] = g;
                            if (a !== 64) {
                                k[v++] = x;
                            }
                            if (b !== 64) {
                                k[v++] = c;
                            }
                        }
                        return k;
                    };
                },
                {
                    "./support": 30,
                    "./utils": 32
                }
            ],
            2: [
                function(t, h, l) {
                    const o = t("./external");
                    const s = t("./stream/DataWorker");
                    const i = t("./stream/Crc32Probe");
                    const m = t("./stream/DataLengthProbe");
                    function g(x, c, d, a, b) {
                        this.compressedSize = x;
                        this.uncompressedSize = c;
                        this.crc32 = d;
                        this.compression = a;
                        this.compressedContent = b;
                    }
                    g.prototype = {
                        getContentWorker: function() {
                            const x = new s(o.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new m("data_length"));
                            const _this = this;
                            x.on("end", function() {
                                if (this.streamInfo.data_length !== _this.uncompressedSize) {
                                    throw new Error("Bug : uncompressed data size mismatch");
                                }
                            });
                            return x;
                        },
                        getCompressedWorker: function() {
                            return new s(o.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
                        }
                    };
                    g.createWorkerFrom = function(x, c, d) {
                        return x.pipe(new i).pipe(new m("uncompressedSize")).pipe(c.compressWorker(d)).pipe(new m("compressedSize")).withStreamInfo("compression", c);
                    };
                    h.exports = g;
                },
                {
                    "./external": 6,
                    "./stream/Crc32Probe": 25,
                    "./stream/DataLengthProbe": 26,
                    "./stream/DataWorker": 27
                }
            ],
            3: [
                function(t, h, l) {
                    const o = t("./stream/GenericWorker");
                    l.STORE = {
                        magic: "\0\0",
                        compressWorker: function() {
                            return new o("STORE compression");
                        },
                        uncompressWorker: function() {
                            return new o("STORE decompression");
                        }
                    };
                    l.DEFLATE = t("./flate");
                },
                {
                    "./flate": 7,
                    "./stream/GenericWorker": 28
                }
            ],
            4: [
                function(t, h, l) {
                    const o = t("./utils");
                    const s = (()=>{
                        let i;
                        const m = [];
                        for(let g = 0; g < 256; g++){
                            i = g;
                            for(let x = 0; x < 8; x++){
                                i = 1 & i ? 3988292384 ^ i >>> 1 : i >>> 1;
                            }
                            m[g] = i;
                        }
                        return m;
                    })();
                    h.exports = function(i, m) {
                        if (i !== undefined && i.length) {
                            if (o.getTypeOf(i) !== "string") {
                                return ((g, x, c)=>{
                                    const d = 0;
                                    const a = s;
                                    const b = d + c;
                                    g ^= -1;
                                    for(let f = d; f < b; f++){
                                        g = g >>> 8 ^ a[255 & (g ^ x[f])];
                                    }
                                    return -1 ^ g;
                                })(0 | m, i, i.length);
                            }
                            return ((g, x, c)=>{
                                const d = 0;
                                const a = s;
                                const b = d + c;
                                g ^= -1;
                                for(let f = d; f < b; f++){
                                    g = g >>> 8 ^ a[255 & (g ^ x.charCodeAt(f))];
                                }
                                return -1 ^ g;
                            })(0 | m, i, i.length);
                        }
                        return 0;
                    };
                },
                {
                    "./utils": 32
                }
            ],
            5: [
                function(t, h, l) {
                    l.base64 = false;
                    l.binary = false;
                    l.dir = false;
                    l.createFolders = true;
                    l.date = null;
                    l.compression = null;
                    l.compressionOptions = null;
                    l.comment = null;
                    l.unixPermissions = null;
                    l.dosPermissions = null;
                },
                {}
            ],
            6: [
                function(t, h, l) {
                    let Promise_1 = null;
                    Promise_1 = typeof Promise !== "undefined" ? Promise : t("lie");
                    h.exports = {
                        Promise: Promise_1
                    };
                },
                {
                    lie: 37
                }
            ],
            7: [
                function(t, h, l) {
                    const o = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Uint32Array !== "undefined";
                    const s = t("pako");
                    const i = t("./utils");
                    const m = t("./stream/GenericWorker");
                    const g = o ? "uint8array" : "array";
                    class x extends m {
                        constructor(c, d){
                            super(`FlateWorker/${c}`);
                            this._pako = null;
                            this._pakoAction = c;
                            this._pakoOptions = d;
                            this.meta = {};
                        }
                        processChunk(c) {
                            this.meta = c.meta;
                            if (this._pako === null) {
                                this._createPako();
                            }
                            this._pako.push(i.transformTo(g, c.data), false);
                        }
                        flush() {
                            m.prototype.flush.call(this);
                            if (this._pako === null) {
                                this._createPako();
                            }
                            this._pako.push([], true);
                        }
                        cleanUp() {
                            m.prototype.cleanUp.call(this);
                            this._pako = null;
                        }
                        _createPako() {
                            this._pako = new s[this._pakoAction]({
                                raw: true,
                                level: this._pakoOptions.level || -1
                            });
                            const _this = this;
                            this._pako.onData = function(d) {
                                _this.push({
                                    data: d,
                                    meta: _this.meta
                                });
                            };
                        }
                    }
                    l.magic = "\b\0";
                    l.compressWorker = function(c) {
                        return new x("Deflate", c);
                    };
                    l.uncompressWorker = function() {
                        return new x("Inflate", {});
                    };
                },
                {
                    "./stream/GenericWorker": 28,
                    "./utils": 32,
                    pako: 38
                }
            ],
            8: [
                function(t, h, l) {
                    function o(a, b) {
                        let f;
                        let v = "";
                        for(f = 0; f < b; f++){
                            v += String.fromCharCode(255 & a);
                            a >>>= 8;
                        }
                        return v;
                    }
                    function s(a, b, f, currentSourceOffset, zipPlatform, encodeFileName) {
                        let _;
                        let A;
                        const { file, compression } = a;
                        const R = encodeFileName !== g.utf8encode;
                        const L = i.transformTo("string", encodeFileName(file.name));
                        const B = i.transformTo("string", g.utf8encode(file.name));
                        const file_comment = file.comment;
                        const V = i.transformTo("string", encodeFileName(file_comment));
                        const j = i.transformTo("string", g.utf8encode(file_comment));
                        const D = B.length !== file.name.length;
                        const u = j.length !== file_comment.length;
                        let w = "";
                        let C = "";
                        let E = "";
                        const { dir, date } = file;
                        const U = {
                            crc32: 0,
                            compressedSize: 0,
                            uncompressedSize: 0
                        };
                        if (!(b && !f)) {
                            U.crc32 = a.crc32;
                            U.compressedSize = a.compressedSize;
                            U.uncompressedSize = a.uncompressedSize;
                        }
                        let F = 0;
                        if (b) {
                            F |= 8;
                        }
                        if (!(R || !D && !u)) {
                            F |= 2048;
                        }
                        let T = 0;
                        let J = 0;
                        if (dir) {
                            T |= 16;
                        }
                        if (zipPlatform === "UNIX") {
                            J = 798;
                            T |= ((X, le)=>{
                                let fe = X;
                                if (!X) {
                                    fe = le ? 16893 : 33204;
                                }
                                return (65535 & fe) << 16;
                            })(file.unixPermissions, dir);
                        } else {
                            J = 20;
                            T |= ((X)=>63 & (X || 0))(file.dosPermissions);
                        }
                        _ = date.getUTCHours();
                        _ <<= 6;
                        _ |= date.getUTCMinutes();
                        _ <<= 5;
                        _ |= date.getUTCSeconds() / 2;
                        A = date.getUTCFullYear() - 1980;
                        A <<= 4;
                        A |= date.getUTCMonth() + 1;
                        A <<= 5;
                        A |= date.getUTCDate();
                        if (D) {
                            C = o(1, 1) + o(x(L), 4) + B;
                            w += `up${o(C.length, 2)}${C}`;
                        }
                        if (u) {
                            E = o(1, 1) + o(x(V), 4) + j;
                            w += `uc${o(E.length, 2)}${E}`;
                        }
                        let Q = "";
                        Q += `
\0`;
                        Q += o(F, 2);
                        Q += compression.magic;
                        Q += o(_, 2);
                        Q += o(A, 2);
                        Q += o(U.crc32, 4);
                        Q += o(U.compressedSize, 4);
                        Q += o(U.uncompressedSize, 4);
                        Q += o(L.length, 2);
                        Q += o(w.length, 2);
                        return {
                            fileRecord: c.LOCAL_FILE_HEADER + Q + L + w,
                            dirRecord: `${c.CENTRAL_FILE_HEADER + o(J, 2) + Q + o(V.length, 2)}\x00\x00\x00\x00${o(T, 4)}${o(currentSourceOffset, 4)}${L}${w}${V}`
                        };
                    }
                    var i = t("../utils");
                    const m = t("../stream/GenericWorker");
                    var g = t("../utf8");
                    var x = t("../crc32");
                    var c = t("../signature");
                    class d extends m {
                        constructor(a, b, f, v){
                            super("ZipFileWorker");
                            this.bytesWritten = 0;
                            this.zipComment = b;
                            this.zipPlatform = f;
                            this.encodeFileName = v;
                            this.streamFiles = a;
                            this.accumulate = false;
                            this.contentBuffer = [];
                            this.dirRecords = [];
                            this.currentSourceOffset = 0;
                            this.entriesCount = 0;
                            this.currentFile = null;
                            this._sources = [];
                        }
                        push(a) {
                            const b = a.meta.percent || 0;
                            const entriesCount = this.entriesCount;
                            const length = this._sources.length;
                            if (this.accumulate) {
                                this.contentBuffer.push(a);
                            } else {
                                this.bytesWritten += a.data.length;
                                m.prototype.push.call(this, {
                                    data: a.data,
                                    meta: {
                                        currentFile: this.currentFile,
                                        percent: entriesCount ? (b + 100 * (entriesCount - length - 1)) / entriesCount : 100
                                    }
                                });
                            }
                        }
                        openedSource(a) {
                            this.currentSourceOffset = this.bytesWritten;
                            this.currentFile = a.file.name;
                            const b = this.streamFiles && !a.file.dir;
                            if (b) {
                                const f = s(a, b, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                                this.push({
                                    data: f.fileRecord,
                                    meta: {
                                        percent: 0
                                    }
                                });
                            } else {
                                this.accumulate = true;
                            }
                        }
                        closedSource(a) {
                            this.accumulate = false;
                            const b = this.streamFiles && !a.file.dir;
                            const f = s(a, b, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
                            this.dirRecords.push(f.dirRecord);
                            if (b) {
                                this.push({
                                    data: ((v)=>c.DATA_DESCRIPTOR + o(v.crc32, 4) + o(v.compressedSize, 4) + o(v.uncompressedSize, 4))(a),
                                    meta: {
                                        percent: 100
                                    }
                                });
                            } else {
                                for(this.push({
                                    data: f.fileRecord,
                                    meta: {
                                        percent: 0
                                    }
                                }); this.contentBuffer.length;){
                                    this.push(this.contentBuffer.shift());
                                }
                            }
                            this.currentFile = null;
                        }
                        flush() {
                            const bytesWritten = this.bytesWritten;
                            for(let b = 0; b < this.dirRecords.length; b++){
                                this.push({
                                    data: this.dirRecords[b],
                                    meta: {
                                        percent: 100
                                    }
                                });
                            }
                            const f = this.bytesWritten - bytesWritten;
                            const v = ((y, k, bytesWritten_1, A, I)=>{
                                const M = i.transformTo("string", I(A));
                                return `${c.CENTRAL_DIRECTORY_END}\x00\x00\x00\x00${o(y, 2)}${o(y, 2)}${o(k, 4)}${o(bytesWritten_1, 4)}${o(M.length, 2)}${M}`;
                            })(this.dirRecords.length, f, bytesWritten, this.zipComment, this.encodeFileName);
                            this.push({
                                data: v,
                                meta: {
                                    percent: 100
                                }
                            });
                        }
                        prepareNextSource() {
                            this.previous = this._sources.shift();
                            this.openedSource(this.previous.streamInfo);
                            if (this.isPaused) {
                                this.previous.pause();
                            } else {
                                this.previous.resume();
                            }
                        }
                        registerPrevious(a) {
                            this._sources.push(a);
                            const _this = this;
                            a.on("data", function(f) {
                                _this.processChunk(f);
                            });
                            a.on("end", function() {
                                _this.closedSource(_this.previous.streamInfo);
                                if (_this._sources.length) {
                                    _this.prepareNextSource();
                                } else {
                                    _this.end();
                                }
                            });
                            a.on("error", function(f) {
                                _this.error(f);
                            });
                            return this;
                        }
                        resume() {
                            return !!m.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? undefined : (this.end(), true));
                        }
                        error(a) {
                            const _sources = this._sources;
                            if (!m.prototype.error.call(this, a)) {
                                return false;
                            }
                            for(let f = 0; f < _sources.length; f++){
                                try {
                                    _sources[f].error(a);
                                } catch  {}
                            }
                            return true;
                        }
                        lock() {
                            m.prototype.lock.call(this);
                            for(let a = this._sources, b = 0; b < a.length; b++){
                                a[b].lock();
                            }
                        }
                    }
                    h.exports = d;
                },
                {
                    "../crc32": 4,
                    "../signature": 23,
                    "../stream/GenericWorker": 28,
                    "../utf8": 31,
                    "../utils": 32
                }
            ],
            9: [
                function(t, h, l) {
                    const o = t("../compressions");
                    const s = t("./ZipFileWorker");
                    l.generateWorker = function(i, m, g) {
                        const x = new s(m.streamFiles, g, m.platform, m.encodeFileName);
                        let c = 0;
                        try {
                            i.forEach((d, a)=>{
                                c++;
                                const b = ((k, _)=>{
                                    const A = k || _;
                                    const I = o[A];
                                    if (!I) {
                                        throw new Error(`${A} is not a valid compression method !`);
                                    }
                                    return I;
                                })(a.options.compression, m.compression);
                                const f = a.options.compressionOptions || m.compressionOptions || {};
                                const { dir, date } = a;
                                a._compressWorker(b, f).withStreamInfo("file", {
                                    name: d,
                                    dir,
                                    date,
                                    comment: a.comment || "",
                                    unixPermissions: a.unixPermissions,
                                    dosPermissions: a.dosPermissions
                                }).pipe(x);
                            });
                            x.entriesCount = c;
                        } catch (error) {
                            x.error(error);
                        }
                        return x;
                    };
                },
                {
                    "../compressions": 3,
                    "./ZipFileWorker": 8
                }
            ],
            10: [
                function(t, h, l) {
                    function o(...args) {
                        if (!(this instanceof o)) {
                            return new o;
                        }
                        if (args.length) {
                            throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
                        }
                        this.files = Object.create(null);
                        this.comment = null;
                        this.root = "";
                        this.clone = function() {
                            const s = new o;
                            for(const i in this){
                                if (typeof this[i] !== "function") {
                                    s[i] = this[i];
                                }
                            }
                            return s;
                        };
                    }
                    (o.prototype = t("./object")).loadAsync = t("./load");
                    o.support = t("./support");
                    o.defaults = t("./defaults");
                    o.version = "3.10.2";
                    o.loadAsync = function(s, i) {
                        return new o().loadAsync(s, i);
                    };
                    o.external = t("./external");
                    h.exports = o;
                },
                {
                    "./defaults": 5,
                    "./external": 6,
                    "./load": 11,
                    "./object": 15,
                    "./support": 30
                }
            ],
            11: [
                function(t, h, l) {
                    const o = t("./utils");
                    const s = t("./external");
                    const i = t("./utf8");
                    const m = t("./zipEntries");
                    const g = t("./stream/Crc32Probe");
                    const x = t("./nodejsUtils");
                    function c(d) {
                        return new s.Promise(function(a, b) {
                            const f = d.decompressed.getContentWorker().pipe(new g);
                            f.on("error", function(v) {
                                b(v);
                            }).on("end", function() {
                                if (f.streamInfo.crc32 !== d.decompressed.crc32) {
                                    b(new Error("Corrupted zip : CRC32 mismatch"));
                                } else {
                                    a();
                                }
                            }).resume();
                        });
                    }
                    h.exports = function(d, a) {
                        const _this = this;
                        a = o.extend(a || {}, {
                            base64: false,
                            checkCRC32: false,
                            optimizedBinaryString: false,
                            createFolders: false,
                            decodeFileName: i.utf8decode
                        });
                        if (x.isNode && x.isStream(d)) {
                            return s.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file."));
                        }
                        return o.prepareContent("the loaded zip file", d, true, a.optimizedBinaryString, a.base64).then((f)=>{
                            const v = new m(a);
                            v.load(f);
                            return v;
                        }).then((f)=>{
                            const v = [
                                s.Promise.resolve(f)
                            ];
                            const f_files = f.files;
                            if (a.checkCRC32) {
                                for(let k = 0; k < f_files.length; k++){
                                    v.push(c(f_files[k]));
                                }
                            }
                            return s.Promise.all(v);
                        }).then((f)=>{
                            const v = f.shift();
                            for(let y = v.files, k = 0; k < y.length; k++){
                                const _ = y[k];
                                const A = _.fileNameStr;
                                const I = o.resolve(_.fileNameStr);
                                _this.file(I, _.decompressed, {
                                    binary: true,
                                    optimizedBinaryString: true,
                                    date: _.date,
                                    dir: _.dir,
                                    comment: _.fileCommentStr.length ? _.fileCommentStr : null,
                                    unixPermissions: _.unixPermissions,
                                    dosPermissions: _.dosPermissions,
                                    createFolders: a.createFolders
                                });
                                if (!_.dir) {
                                    _this.file(I).unsafeOriginalName = A;
                                }
                            }
                            if (v.zipComment.length) {
                                _this.comment = v.zipComment;
                            }
                            return _this;
                        });
                    };
                },
                {
                    "./external": 6,
                    "./nodejsUtils": 14,
                    "./stream/Crc32Probe": 25,
                    "./utf8": 31,
                    "./utils": 32,
                    "./zipEntries": 33
                }
            ],
            12: [
                function(t, h, l) {
                    const o = t("../utils");
                    const s = t("../stream/GenericWorker");
                    class i extends s {
                        constructor(m, g){
                            super(`Nodejs stream input adapter for ${m}`);
                            this._upstreamEnded = false;
                            this._bindStream(g);
                        }
                        _bindStream(m) {
                            const _this = this;
                            (this._stream = m).pause();
                            m.on("data", function(x) {
                                _this.push({
                                    data: x,
                                    meta: {
                                        percent: 0
                                    }
                                });
                            }).on("error", function(x) {
                                if (_this.isPaused) {
                                    this.generatedError = x;
                                } else {
                                    _this.error(x);
                                }
                            }).on("end", function() {
                                if (_this.isPaused) {
                                    _this._upstreamEnded = true;
                                } else {
                                    _this.end();
                                }
                            });
                        }
                        pause() {
                            return !!s.prototype.pause.call(this) && (this._stream.pause(), true);
                        }
                        resume() {
                            return !!s.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
                        }
                    }
                    h.exports = i;
                },
                {
                    "../stream/GenericWorker": 28,
                    "../utils": 32
                }
            ],
            13: [
                function(t, h, l) {
                    const Readable = t("readable-stream").Readable;
                    class s extends Readable {
                        constructor(i, m, g){
                            super(m);
                            this._helper = i;
                            const _this = this;
                            i.on("data", function(c, d) {
                                if (!_this.push(c)) {
                                    _this._helper.pause();
                                }
                                if (g) {
                                    g(d);
                                }
                            }).on("error", function(c) {
                                _this.emit("error", c);
                            }).on("end", function() {
                                _this.push(null);
                            });
                        }
                        _read() {
                            this._helper.resume();
                        }
                    }
                    h.exports = s;
                },
                {
                    "../utils": 32,
                    "readable-stream": 16
                }
            ],
            14: [
                function(t, h, l) {
                    h.exports = {
                        isNode: typeof Buffer !== "undefined",
                        newBufferFrom: function(o, s) {
                            if (Buffer.from && Buffer.from !== Uint8Array.from) {
                                return Buffer.from(o, s);
                            }
                            if (typeof o === "number") {
                                throw new Error('The "data" argument must not be a number');
                            }
                            return new Buffer(o, s);
                        },
                        allocBuffer: function(o) {
                            if (Buffer.alloc) {
                                return Buffer.alloc(o);
                            }
                            const s = new Buffer(o);
                            s.fill(0);
                            return s;
                        },
                        isBuffer: function(o) {
                            return Buffer.isBuffer(o);
                        },
                        isStream: function(o) {
                            return o && typeof o.on === "function" && typeof o.pause === "function" && typeof o.resume === "function";
                        }
                    };
                },
                {}
            ],
            15: [
                function(t, h, l) {
                    function o(I, M, R) {
                        let L;
                        let B = i.getTypeOf(M);
                        const O = i.extend(R || {}, x);
                        O.date = O.date || new Date;
                        if (O.compression !== null) {
                            O.compression = O.compression.toUpperCase();
                        }
                        if (typeof O.unixPermissions === "string") {
                            O.unixPermissions = parseInt(O.unixPermissions, 8);
                        }
                        if (O.unixPermissions && 16384 & O.unixPermissions) {
                            O.dir = true;
                        }
                        if (O.dosPermissions && 16 & O.dosPermissions) {
                            O.dir = true;
                        }
                        if (O.dir) {
                            I = y(I);
                        }
                        if (O.createFolders && (L = v(I))) {
                            k.call(this, L, true);
                        }
                        const V = B === "string" && O.binary === false && O.base64 === false;
                        if (!(R && R.binary !== undefined)) {
                            O.binary = !V;
                        }
                        if (M instanceof c && M.uncompressedSize === 0 || O.dir || !M || M.length === 0) {
                            O.base64 = false;
                            O.binary = true;
                            M = "";
                            O.compression = "STORE";
                            B = "string";
                        }
                        let j = null;
                        j = M instanceof c || M instanceof m ? M : b.isNode && b.isStream(M) ? new f(I, M) : i.prepareContent(I, M, O.binary, O.optimizedBinaryString, O.base64);
                        const D = new d(I, j, O);
                        this.files[I] = D;
                    }
                    const s = t("./utf8");
                    var i = t("./utils");
                    var m = t("./stream/GenericWorker");
                    const g = t("./stream/StreamHelper");
                    var x = t("./defaults");
                    var c = t("./compressedObject");
                    var d = t("./zipObject");
                    const a = t("./generate");
                    var b = t("./nodejsUtils");
                    var f = t("./nodejs/NodejsStreamInputAdapter");
                    var v = (I)=>{
                        if (I.slice(-1) === "/") {
                            I = I.substring(0, I.length - 1);
                        }
                        const M = I.lastIndexOf("/");
                        if (M > 0) {
                            return I.substring(0, M);
                        }
                        return "";
                    };
                    var y = (I)=>{
                        if (I.slice(-1) !== "/") {
                            I += "/";
                        }
                        return I;
                    };
                    var k = function(I, createFolders) {
                        createFolders = createFolders !== undefined ? createFolders : x.createFolders;
                        I = y(I);
                        if (!this.files[I]) {
                            o.call(this, I, null, {
                                dir: true,
                                createFolders
                            });
                        }
                        return this.files[I];
                    };
                    function _(I) {
                        return Object.prototype.toString.call(I) === "[object RegExp]";
                    }
                    const A = {
                        load: function() {
                            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
                        },
                        forEach: function(I) {
                            let M;
                            let R;
                            let L;
                            for(M in this.files){
                                L = this.files[M];
                                if ((R = M.slice(this.root.length, M.length)) && M.slice(0, this.root.length) === this.root) {
                                    I(R, L);
                                }
                            }
                        },
                        filter: function(I) {
                            const M = [];
                            this.forEach((R, L)=>{
                                if (I(R, L)) {
                                    M.push(L);
                                }
                            });
                            return M;
                        },
                        file: function(I, M, R) {
                            if (arguments.length !== 1) {
                                I = this.root + I;
                                o.call(this, I, M, R);
                                return this;
                            }
                            if (_(I)) {
                                const L = I;
                                return this.filter((O, V)=>!V.dir && L.test(O));
                            }
                            const B = this.files[this.root + I];
                            if (B && !B.dir) {
                                return B;
                            }
                            return null;
                        },
                        folder: function(I) {
                            if (!I) {
                                return this;
                            }
                            if (_(I)) {
                                return this.filter((B, O)=>O.dir && I.test(B));
                            }
                            const M = this.root + I;
                            const R = k.call(this, M);
                            const L = this.clone();
                            L.root = R.name;
                            return L;
                        },
                        remove: function(I) {
                            I = this.root + I;
                            let M = this.files[I];
                            if (!M) {
                                if (I.slice(-1) !== "/") {
                                    I += "/";
                                }
                                M = this.files[I];
                            }
                            if (M && !M.dir) {
                                delete this.files[I];
                            } else {
                                for(let R = this.filter((B, O)=>O.name.slice(0, I.length) === I), L = 0; L < R.length; L++){
                                    delete this.files[R[L].name];
                                }
                            }
                            return this;
                        },
                        generate: function() {
                            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
                        },
                        generateInternalStream: function(I) {
                            let M;
                            let R = {};
                            try {
                                R = i.extend(I || {}, {
                                    streamFiles: false,
                                    compression: "STORE",
                                    compressionOptions: null,
                                    type: "",
                                    platform: "DOS",
                                    comment: null,
                                    mimeType: "application/zip",
                                    encodeFileName: s.utf8encode
                                });
                                R.type = R.type.toLowerCase();
                                R.compression = R.compression.toUpperCase();
                                if (R.type === "binarystring") {
                                    R.type = "string";
                                }
                                if (!R.type) {
                                    throw new Error("No output type specified.");
                                }
                                i.checkSupport(R.type);
                                if (!(R.platform !== "darwin" && R.platform !== "freebsd" && R.platform !== "linux" && R.platform !== "sunos")) {
                                    R.platform = "UNIX";
                                }
                                if (R.platform === "win32") {
                                    R.platform = "DOS";
                                }
                                const L = R.comment || this.comment || "";
                                M = a.generateWorker(this, R, L);
                            } catch (error) {
                                (M = new m("error")).error(error);
                            }
                            return new g(M, R.type || "string", R.mimeType);
                        },
                        generateAsync: function(I, M) {
                            return this.generateInternalStream(I).accumulate(M);
                        },
                        generateNodeStream: function(I, M) {
                            if (!(I = I || {}).type) {
                                I.type = "nodebuffer";
                            }
                            return this.generateInternalStream(I).toNodejsStream(M);
                        }
                    };
                    h.exports = A;
                },
                {
                    "./compressedObject": 2,
                    "./defaults": 5,
                    "./generate": 9,
                    "./nodejs/NodejsStreamInputAdapter": 12,
                    "./nodejsUtils": 14,
                    "./stream/GenericWorker": 28,
                    "./stream/StreamHelper": 29,
                    "./utf8": 31,
                    "./utils": 32,
                    "./zipObject": 35
                }
            ],
            16: [
                function(t, h, l) {
                    h.exports = t("stream");
                },
                {
                    stream: undefined
                }
            ],
            17: [
                function(t, h, l) {
                    const o = t("./DataReader");
                    class s extends o {
                        constructor(i){
                            super(i);
                            for(let m = 0; m < this.data.length; m++){
                                i[m] = 255 & i[m];
                            }
                        }
                        byteAt(i) {
                            return this.data[this.zero + i];
                        }
                        lastIndexOfSignature(i) {
                            const m = i.charCodeAt(0);
                            const g = i.charCodeAt(1);
                            const x = i.charCodeAt(2);
                            const c = i.charCodeAt(3);
                            for(let d = this.length - 4; d >= 0; --d){
                                if (this.data[d] === m && this.data[d + 1] === g && this.data[d + 2] === x && this.data[d + 3] === c) {
                                    return d - this.zero;
                                }
                            }
                            return -1;
                        }
                        readAndCheckSignature(i) {
                            const m = i.charCodeAt(0);
                            const g = i.charCodeAt(1);
                            const x = i.charCodeAt(2);
                            const c = i.charCodeAt(3);
                            const d = this.readData(4);
                            return m === d[0] && g === d[1] && x === d[2] && c === d[3];
                        }
                        readData(i) {
                            this.checkOffset(i);
                            if (i === 0) {
                                return [];
                            }
                            const m = this.data.slice(this.zero + this.index, this.zero + this.index + i);
                            this.index += i;
                            return m;
                        }
                    }
                    h.exports = s;
                },
                {
                    "../utils": 32,
                    "./DataReader": 18
                }
            ],
            18: [
                function(t, h, l) {
                    const o = t("../utils");
                    function s(i) {
                        this.data = i;
                        this.length = i.length;
                        this.index = 0;
                        this.zero = 0;
                    }
                    s.prototype = {
                        checkOffset: function(i) {
                            this.checkIndex(this.index + i);
                        },
                        checkIndex: function(i) {
                            if (this.length < this.zero + i || i < 0) {
                                throw new Error(`End of data reached (data length = ${this.length}, asked index = ${i}). Corrupted zip ?`);
                            }
                        },
                        setIndex: function(i) {
                            this.checkIndex(i);
                            this.index = i;
                        },
                        skip: function(i) {
                            this.setIndex(this.index + i);
                        },
                        byteAt: function() {},
                        readInt: function(i) {
                            let m;
                            let g = 0;
                            this.checkOffset(i);
                            for(m = this.index + i - 1; m >= this.index; m--){
                                g = (g << 8) + this.byteAt(m);
                            }
                            this.index += i;
                            return g;
                        },
                        readString: function(i) {
                            return o.transformTo("string", this.readData(i));
                        },
                        readData: function() {},
                        lastIndexOfSignature: function() {},
                        readAndCheckSignature: function() {},
                        readDate: function() {
                            const i = this.readInt(4);
                            return new Date(Date.UTC(1980 + (i >> 25 & 127), (i >> 21 & 15) - 1, i >> 16 & 31, i >> 11 & 31, i >> 5 & 63, (31 & i) << 1));
                        }
                    };
                    h.exports = s;
                },
                {
                    "../utils": 32
                }
            ],
            19: [
                function(t, h, l) {
                    const o = t("./Uint8ArrayReader");
                    class s extends o {
                        constructor(i){
                            super(i);
                        }
                        readData(i) {
                            this.checkOffset(i);
                            const m = this.data.slice(this.zero + this.index, this.zero + this.index + i);
                            this.index += i;
                            return m;
                        }
                    }
                    h.exports = s;
                },
                {
                    "../utils": 32,
                    "./Uint8ArrayReader": 21
                }
            ],
            20: [
                function(t, h, l) {
                    const o = t("./DataReader");
                    class s extends o {
                        constructor(i){
                            super(i);
                        }
                        byteAt(i) {
                            return this.data.charCodeAt(this.zero + i);
                        }
                        lastIndexOfSignature(i) {
                            return this.data.lastIndexOf(i) - this.zero;
                        }
                        readAndCheckSignature(i) {
                            return i === this.readData(4);
                        }
                        readData(i) {
                            this.checkOffset(i);
                            const m = this.data.slice(this.zero + this.index, this.zero + this.index + i);
                            this.index += i;
                            return m;
                        }
                    }
                    h.exports = s;
                },
                {
                    "../utils": 32,
                    "./DataReader": 18
                }
            ],
            21: [
                function(t, h, l) {
                    const o = t("./ArrayReader");
                    class s extends o {
                        constructor(i){
                            super(i);
                        }
                        readData(i) {
                            this.checkOffset(i);
                            if (i === 0) {
                                return new Uint8Array(0);
                            }
                            const m = this.data.subarray(this.zero + this.index, this.zero + this.index + i);
                            this.index += i;
                            return m;
                        }
                    }
                    h.exports = s;
                },
                {
                    "../utils": 32,
                    "./ArrayReader": 17
                }
            ],
            22: [
                function(t, h, l) {
                    const o = t("../utils");
                    const s = t("../support");
                    const i = t("./ArrayReader");
                    const m = t("./StringReader");
                    const g = t("./NodeBufferReader");
                    const x = t("./Uint8ArrayReader");
                    h.exports = function(c) {
                        const d = o.getTypeOf(c);
                        o.checkSupport(d);
                        if (d !== "string" || s.uint8array) {
                            if (d === "nodebuffer") {
                                return new g(c);
                            }
                            if (s.uint8array) {
                                return new x(o.transformTo("uint8array", c));
                            }
                            return new i(o.transformTo("array", c));
                        }
                        return new m(c);
                    };
                },
                {
                    "../support": 30,
                    "../utils": 32,
                    "./ArrayReader": 17,
                    "./NodeBufferReader": 19,
                    "./StringReader": 20,
                    "./Uint8ArrayReader": 21
                }
            ],
            23: [
                function(t, h, l) {
                    l.LOCAL_FILE_HEADER = "PK";
                    l.CENTRAL_FILE_HEADER = "PK";
                    l.CENTRAL_DIRECTORY_END = "PK";
                    l.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07";
                    l.ZIP64_CENTRAL_DIRECTORY_END = "PK";
                    l.DATA_DESCRIPTOR = "PK\x07\b";
                },
                {}
            ],
            24: [
                function(t, h, l) {
                    const o = t("./GenericWorker");
                    const s = t("../utils");
                    class i extends o {
                        constructor(m){
                            super(`ConvertWorker to ${m}`);
                            this.destType = m;
                        }
                        processChunk(m) {
                            this.push({
                                data: s.transformTo(this.destType, m.data),
                                meta: m.meta
                            });
                        }
                    }
                    h.exports = i;
                },
                {
                    "../utils": 32,
                    "./GenericWorker": 28
                }
            ],
            25: [
                function(t, h, l) {
                    const o = t("./GenericWorker");
                    const s = t("../crc32");
                    class i extends o {
                        constructor(){
                            super("Crc32Probe");
                            this.withStreamInfo("crc32", 0);
                        }
                        processChunk(m) {
                            this.streamInfo.crc32 = s(m.data, this.streamInfo.crc32 || 0);
                            this.push(m);
                        }
                    }
                    h.exports = i;
                },
                {
                    "../crc32": 4,
                    "../utils": 32,
                    "./GenericWorker": 28
                }
            ],
            26: [
                function(t, h, l) {
                    const o = t("../utils");
                    const s = t("./GenericWorker");
                    class i extends s {
                        constructor(m){
                            super(`DataLengthProbe for ${m}`);
                            this.propName = m;
                            this.withStreamInfo(m, 0);
                        }
                        processChunk(m) {
                            if (m) {
                                const g = this.streamInfo[this.propName] || 0;
                                this.streamInfo[this.propName] = g + m.data.length;
                            }
                            s.prototype.processChunk.call(this, m);
                        }
                    }
                    h.exports = i;
                },
                {
                    "../utils": 32,
                    "./GenericWorker": 28
                }
            ],
            27: [
                function(t, h, l) {
                    const o = t("../utils");
                    const s = t("./GenericWorker");
                    class i extends s {
                        constructor(m){
                            super("DataWorker");
                            const _this = this;
                            this.dataIsReady = false;
                            this.index = 0;
                            this.max = 0;
                            this.data = null;
                            this.type = "";
                            this._tickScheduled = false;
                            m.then((x)=>{
                                _this.dataIsReady = true;
                                _this.data = x;
                                _this.max = x && x.length || 0;
                                _this.type = o.getTypeOf(x);
                                if (!_this.isPaused) {
                                    _this._tickAndRepeat();
                                }
                            }, (x)=>{
                                _this.error(x);
                            });
                        }
                        cleanUp() {
                            s.prototype.cleanUp.call(this);
                            this.data = null;
                        }
                        resume() {
                            return !!s.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, o.delay(this._tickAndRepeat, [], this)), true);
                        }
                        _tickAndRepeat() {
                            this._tickScheduled = false;
                            if (!(this.isPaused || this.isFinished)) {
                                this._tick();
                                if (!this.isFinished) {
                                    o.delay(this._tickAndRepeat, [], this);
                                    this._tickScheduled = true;
                                }
                            }
                        }
                        _tick() {
                            if (this.isPaused || this.isFinished) {
                                return false;
                            }
                            let m = null;
                            const g = Math.min(this.max, this.index + 16384);
                            if (this.index >= this.max) {
                                return this.end();
                            }
                            switch(this.type){
                                case "string":
                                    m = this.data.substring(this.index, g);
                                    break;
                                case "uint8array":
                                    m = this.data.subarray(this.index, g);
                                    break;
                                case "array":
                                case "nodebuffer":
                                    m = this.data.slice(this.index, g);
                            }
                            this.index = g;
                            return this.push({
                                data: m,
                                meta: {
                                    percent: this.max ? this.index / this.max * 100 : 0
                                }
                            });
                        }
                    }
                    h.exports = i;
                },
                {
                    "../utils": 32,
                    "./GenericWorker": 28
                }
            ],
            28: [
                function(t, h, l) {
                    function o(s) {
                        this.name = s || "default";
                        this.streamInfo = {};
                        this.generatedError = null;
                        this.extraStreamInfo = {};
                        this.isPaused = true;
                        this.isFinished = false;
                        this.isLocked = false;
                        this._listeners = {
                            data: [],
                            end: [],
                            error: []
                        };
                        this.previous = null;
                    }
                    o.prototype = {
                        push: function(s) {
                            this.emit("data", s);
                        },
                        end: function() {
                            if (this.isFinished) {
                                return false;
                            }
                            this.flush();
                            try {
                                this.emit("end");
                                this.cleanUp();
                                this.isFinished = true;
                            } catch (error) {
                                this.emit("error", error);
                            }
                            return true;
                        },
                        error: function(s) {
                            return !this.isFinished && (this.isPaused ? this.generatedError = s : (this.isFinished = true, this.emit("error", s), this.previous && this.previous.error(s), this.cleanUp()), true);
                        },
                        on: function(s, i) {
                            this._listeners[s].push(i);
                            return this;
                        },
                        cleanUp: function() {
                            this.streamInfo = this.generatedError = this.extraStreamInfo = null;
                            this._listeners = [];
                        },
                        emit: function(s, i) {
                            if (this._listeners[s]) {
                                for(let m = 0; m < this._listeners[s].length; m++){
                                    this._listeners[s][m].call(this, i);
                                }
                            }
                        },
                        pipe: function(s) {
                            return s.registerPrevious(this);
                        },
                        registerPrevious: function(s) {
                            if (this.isLocked) {
                                throw new Error(`The stream '${this}' has already been used.`);
                            }
                            this.streamInfo = s.streamInfo;
                            this.mergeStreamInfo();
                            this.previous = s;
                            const _this = this;
                            s.on("data", function(m) {
                                _this.processChunk(m);
                            });
                            s.on("end", function() {
                                _this.end();
                            });
                            s.on("error", function(m) {
                                _this.error(m);
                            });
                            return this;
                        },
                        pause: function() {
                            return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
                        },
                        resume: function() {
                            if (!this.isPaused || this.isFinished) {
                                return false;
                            }
                            let s = this.isPaused = false;
                            if (this.generatedError) {
                                this.error(this.generatedError);
                                s = true;
                            }
                            if (this.previous) {
                                this.previous.resume();
                            }
                            return !s;
                        },
                        flush: function() {},
                        processChunk: function(s) {
                            this.push(s);
                        },
                        withStreamInfo: function(s, i) {
                            this.extraStreamInfo[s] = i;
                            this.mergeStreamInfo();
                            return this;
                        },
                        mergeStreamInfo: function() {
                            for(const s in this.extraStreamInfo){
                                if (Object.prototype.hasOwnProperty.call(this.extraStreamInfo, s)) {
                                    this.streamInfo[s] = this.extraStreamInfo[s];
                                }
                            }
                        },
                        lock: function() {
                            if (this.isLocked) {
                                throw new Error(`The stream '${this}' has already been used.`);
                            }
                            this.isLocked = true;
                            if (this.previous) {
                                this.previous.lock();
                            }
                        },
                        toString: function() {
                            const s = `Worker ${this.name}`;
                            if (this.previous) {
                                return `${this.previous} -> ${s}`;
                            }
                            return s;
                        }
                    };
                    h.exports = o;
                },
                {}
            ],
            29: [
                function(t, h, l) {
                    const o = t("../utils");
                    const s = t("./ConvertWorker");
                    const i = t("./GenericWorker");
                    const m = t("../base64");
                    const g = t("../support");
                    const x = t("../external");
                    let c = null;
                    if (g.nodestream) {
                        try {
                            c = t("../nodejs/NodejsStreamOutputAdapter");
                        } catch  {}
                    }
                    function d(b, f) {
                        return new x.Promise(function(v, y) {
                            let k = [];
                            const { _internalType, _outputType, _mimeType } = b;
                            b.on("data", function(M, R) {
                                k.push(M);
                                if (f) {
                                    f(R);
                                }
                            }).on("error", function(M) {
                                k = [];
                                y(M);
                            }).on("end", function() {
                                try {
                                    const M = ((_outputType_1, L, _mimeType_1)=>{
                                        switch(_outputType_1){
                                            case "blob":
                                                return o.newBlob(o.transformTo("arraybuffer", L), _mimeType_1);
                                            case "base64":
                                                return m.encode(L);
                                            default:
                                                return o.transformTo(_outputType_1, L);
                                        }
                                    })(_outputType, ((_internalType_1, L)=>{
                                        let B;
                                        let O = 0;
                                        let V = null;
                                        let j = 0;
                                        for(B = 0; B < L.length; B++){
                                            j += L[B].length;
                                        }
                                        switch(_internalType_1){
                                            case "string":
                                                return L.join("");
                                            case "array":
                                                return Array.prototype.concat.apply([], L);
                                            case "uint8array":
                                                V = new Uint8Array(j);
                                                for(B = 0; B < L.length; B++){
                                                    V.set(L[B], O);
                                                    O += L[B].length;
                                                }
                                                return V;
                                            case "nodebuffer":
                                                return Buffer.concat(L);
                                            default:
                                                throw new Error(`concat : unsupported type '${_internalType_1}'`);
                                        }
                                    })(_internalType, k), _mimeType);
                                    v(M);
                                } catch (error) {
                                    y(error);
                                }
                                k = [];
                            }).resume();
                        });
                    }
                    function a(b, f, v) {
                        let y = f;
                        switch(f){
                            case "blob":
                            case "arraybuffer":
                                y = "uint8array";
                                break;
                            case "base64":
                                y = "string";
                        }
                        try {
                            this._internalType = y;
                            this._outputType = f;
                            this._mimeType = v;
                            o.checkSupport(y);
                            this._worker = b.pipe(new s(y));
                            b.lock();
                        } catch (error) {
                            this._worker = new i("error");
                            this._worker.error(error);
                        }
                    }
                    a.prototype = {
                        accumulate: function(b) {
                            return d(this, b);
                        },
                        on: function(b, f) {
                            const _this = this;
                            if (b === "data") {
                                this._worker.on(b, function(y) {
                                    f.call(_this, y.data, y.meta);
                                });
                            } else {
                                this._worker.on(b, function() {
                                    o.delay(f, arguments, _this);
                                });
                            }
                            return this;
                        },
                        resume: function() {
                            o.delay(this._worker.resume, [], this._worker);
                            return this;
                        },
                        pause: function() {
                            this._worker.pause();
                            return this;
                        },
                        toNodejsStream: function(b) {
                            o.checkSupport("nodestream");
                            if (this._outputType !== "nodebuffer") {
                                throw new Error(`${this._outputType} is not supported by this method`);
                            }
                            return new c(this, {
                                objectMode: this._outputType !== "nodebuffer"
                            }, b);
                        }
                    };
                    h.exports = a;
                },
                {
                    "../base64": 1,
                    "../external": 6,
                    "../nodejs/NodejsStreamOutputAdapter": 13,
                    "../support": 30,
                    "../utils": 32,
                    "./ConvertWorker": 24,
                    "./GenericWorker": 28
                }
            ],
            30: [
                function(t, h, l) {
                    l.base64 = true;
                    l.array = true;
                    l.string = true;
                    l.arraybuffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined";
                    l.nodebuffer = typeof Buffer !== "undefined";
                    l.uint8array = typeof Uint8Array !== "undefined";
                    if (typeof ArrayBuffer === "undefined") {
                        l.blob = false;
                    } else {
                        const o = new ArrayBuffer(0);
                        try {
                            l.blob = new Blob([
                                o
                            ], {
                                type: "application/zip"
                            }).size === 0;
                        } catch  {
                            try {
                                const s = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder);
                                s.append(o);
                                l.blob = s.getBlob("application/zip").size === 0;
                            } catch  {
                                l.blob = false;
                            }
                        }
                    }
                    try {
                        l.nodestream = !!t("readable-stream").Readable;
                    } catch  {
                        l.nodestream = false;
                    }
                },
                {
                    "readable-stream": 16
                }
            ],
            31: [
                function(t, h, l) {
                    const o = t("./utils");
                    const s = t("./support");
                    const i = t("./nodejsUtils");
                    const m = t("./stream/GenericWorker");
                    const g = new Array(256);
                    for(let x = 0; x < 256; x++){
                        g[x] = x >= 252 ? 6 : x >= 248 ? 5 : x >= 240 ? 4 : x >= 224 ? 3 : x >= 192 ? 2 : 1;
                    }
                    g[254] = g[254] = 1;
                    class c extends m {
                        constructor(){
                            super("utf-8 decode");
                            this.leftOver = null;
                        }
                        processChunk(a) {
                            let b = o.transformTo(s.uint8array ? "uint8array" : "array", a.data);
                            if (this.leftOver && this.leftOver.length) {
                                if (s.uint8array) {
                                    const f = b;
                                    (b = new Uint8Array(f.length + this.leftOver.length)).set(this.leftOver, 0);
                                    b.set(f, this.leftOver.length);
                                } else {
                                    b = this.leftOver.concat(b);
                                }
                                this.leftOver = null;
                            }
                            const v = ((k, _)=>{
                                let A;
                                if ((_ = _ || k.length) > k.length) {
                                    _ = k.length;
                                }
                                for(A = _ - 1; A >= 0 && (192 & k[A]) == 128;){
                                    A--;
                                }
                                if (A < 0 || A === 0) {
                                    return _;
                                }
                                if (A + g[k[A]] > _) {
                                    return A;
                                }
                                return _;
                            })(b);
                            let y = b;
                            if (v !== b.length) {
                                if (s.uint8array) {
                                    y = b.subarray(0, v);
                                    this.leftOver = b.subarray(v, b.length);
                                } else {
                                    y = b.slice(0, v);
                                    this.leftOver = b.slice(v, b.length);
                                }
                            }
                            this.push({
                                data: l.utf8decode(y),
                                meta: a.meta
                            });
                        }
                        flush() {
                            if (this.leftOver && this.leftOver.length) {
                                this.push({
                                    data: l.utf8decode(this.leftOver),
                                    meta: {}
                                });
                                this.leftOver = null;
                            }
                        }
                    }
                    class d extends m {
                        constructor(){
                            super("utf-8 encode");
                        }
                        processChunk(a) {
                            this.push({
                                data: l.utf8encode(a.data),
                                meta: a.meta
                            });
                        }
                    }
                    l.utf8encode = function(a) {
                        if (s.nodebuffer) {
                            return i.newBufferFrom(a, "utf-8");
                        }
                        return ((b)=>{
                            let f;
                            let v;
                            let y;
                            let k;
                            let _;
                            const b_length = b.length;
                            let I = 0;
                            for(k = 0; k < b_length; k++){
                                if ((64512 & (v = b.charCodeAt(k))) == 55296 && k + 1 < b_length && (64512 & (y = b.charCodeAt(k + 1))) == 56320) {
                                    v = 65536 + (v - 55296 << 10) + (y - 56320);
                                    k++;
                                }
                                I += v < 128 ? 1 : v < 2048 ? 2 : v < 65536 ? 3 : 4;
                            }
                            f = s.uint8array ? new Uint8Array(I) : new Array(I);
                            for(k = _ = 0; _ < I; k++){
                                if ((64512 & (v = b.charCodeAt(k))) == 55296 && k + 1 < b_length && (64512 & (y = b.charCodeAt(k + 1))) == 56320) {
                                    v = 65536 + (v - 55296 << 10) + (y - 56320);
                                    k++;
                                }
                                if (v < 128) {
                                    f[_++] = v;
                                } else {
                                    if (v < 2048) {
                                        f[_++] = 192 | v >>> 6;
                                    } else {
                                        if (v < 65536) {
                                            f[_++] = 224 | v >>> 12;
                                        } else {
                                            f[_++] = 240 | v >>> 18;
                                            f[_++] = 128 | v >>> 12 & 63;
                                        }
                                        f[_++] = 128 | v >>> 6 & 63;
                                    }
                                    f[_++] = 128 | 63 & v;
                                }
                            }
                            return f;
                        })(a);
                    };
                    l.utf8decode = function(a) {
                        if (s.nodebuffer) {
                            return o.transformTo("nodebuffer", a).toString("utf-8");
                        }
                        return ((b)=>{
                            let f;
                            let v;
                            let y;
                            let k;
                            const b_length = b.length;
                            let A = new Array(2 * b_length);
                            for(f = v = 0; f < b_length;){
                                if ((y = b[f++]) < 128) {
                                    A[v++] = y;
                                } else if ((k = g[y]) > 4) {
                                    A[v++] = 65533;
                                    f += k - 1;
                                } else {
                                    for(y &= k === 2 ? 31 : k === 3 ? 15 : 7; k > 1 && f < b_length;){
                                        y = y << 6 | 63 & b[f++];
                                        k--;
                                    }
                                    if (k > 1) {
                                        A[v++] = 65533;
                                    } else if (y < 65536) {
                                        A[v++] = y;
                                    } else {
                                        y -= 65536;
                                        A[v++] = 55296 | y >> 10 & 1023;
                                        A[v++] = 56320 | 1023 & y;
                                    }
                                }
                            }
                            if (A.length !== v) {
                                if (A.subarray) {
                                    A = A.subarray(0, v);
                                } else {
                                    A.length = v;
                                }
                            }
                            return o.applyFromCharCode(A);
                        })(a = o.transformTo(s.uint8array ? "uint8array" : "array", a));
                    };
                    l.Utf8DecodeWorker = c;
                    l.Utf8EncodeWorker = d;
                },
                {
                    "./nodejsUtils": 14,
                    "./stream/GenericWorker": 28,
                    "./support": 30,
                    "./utils": 32
                }
            ],
            32: [
                function(t, h, l) {
                    const o = t("./support");
                    const s = t("./base64");
                    const i = t("./nodejsUtils");
                    const m = t("./external");
                    function g(f) {
                        return f;
                    }
                    function x(f, v) {
                        for(let y = 0; y < f.length; ++y){
                            v[y] = 255 & f.charCodeAt(y);
                        }
                        return v;
                    }
                    t("setimmediate");
                    l.newBlob = function(f, v) {
                        l.checkSupport("blob");
                        try {
                            return new Blob([
                                f
                            ], {
                                type: v
                            });
                        } catch  {
                            try {
                                const y = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder);
                                y.append(f);
                                return y.getBlob(v);
                            } catch  {
                                throw new Error("Bug : can't construct the Blob.");
                            }
                        }
                    };
                    const c = {
                        stringifyByChunk: function(f, v, y) {
                            const k = [];
                            let _ = 0;
                            const f_length = f.length;
                            if (f_length <= y) {
                                return String.fromCharCode.apply(null, f);
                            }
                            while(_ < f_length){
                                if (v === "array" || v === "nodebuffer") {
                                    k.push(String.fromCharCode.apply(null, f.slice(_, Math.min(_ + y, f_length))));
                                } else {
                                    k.push(String.fromCharCode.apply(null, f.subarray(_, Math.min(_ + y, f_length))));
                                }
                                _ += y;
                            }
                            return k.join("");
                        },
                        stringifyByChar: function(f) {
                            let v = "";
                            for(let y = 0; y < f.length; y++){
                                v += String.fromCharCode(f[y]);
                            }
                            return v;
                        },
                        applyCanBeUsed: {
                            uint8array: (()=>{
                                try {
                                    return o.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
                                } catch  {
                                    return false;
                                }
                            })(),
                            nodebuffer: (()=>{
                                try {
                                    return o.nodebuffer && String.fromCharCode.apply(null, i.allocBuffer(1)).length === 1;
                                } catch  {
                                    return false;
                                }
                            })()
                        }
                    };
                    function string(f) {
                        let v = 65536;
                        const y = l.getTypeOf(f);
                        let k = true;
                        if (y === "uint8array") {
                            k = c.applyCanBeUsed.uint8array;
                        } else if (y === "nodebuffer") {
                            k = c.applyCanBeUsed.nodebuffer;
                        }
                        if (k) {
                            while(v > 1){
                                try {
                                    return c.stringifyByChunk(f, y, v);
                                } catch  {
                                    v = Math.floor(v / 2);
                                }
                            }
                        }
                        return c.stringifyByChar(f);
                    }
                    function a(f, v) {
                        for(let y = 0; y < f.length; y++){
                            v[y] = f[y];
                        }
                        return v;
                    }
                    l.applyFromCharCode = string;
                    const b = {};
                    b.string = {
                        string: g,
                        array: function(f) {
                            return x(f, new Array(f.length));
                        },
                        arraybuffer: function(f) {
                            return b.string.uint8array(f).buffer;
                        },
                        uint8array: function(f) {
                            return x(f, new Uint8Array(f.length));
                        },
                        nodebuffer: function(f) {
                            return x(f, i.allocBuffer(f.length));
                        }
                    };
                    b.array = {
                        string,
                        array: g,
                        arraybuffer: function(f) {
                            return new Uint8Array(f).buffer;
                        },
                        uint8array: function(f) {
                            return new Uint8Array(f);
                        },
                        nodebuffer: function(f) {
                            return i.newBufferFrom(f);
                        }
                    };
                    b.arraybuffer = {
                        string: function(f) {
                            return string(new Uint8Array(f));
                        },
                        array: function(f) {
                            return a(new Uint8Array(f), new Array(f.byteLength));
                        },
                        arraybuffer: g,
                        uint8array: function(f) {
                            return new Uint8Array(f);
                        },
                        nodebuffer: function(f) {
                            return i.newBufferFrom(new Uint8Array(f));
                        }
                    };
                    b.uint8array = {
                        string,
                        array: function(f) {
                            return a(f, new Array(f.length));
                        },
                        arraybuffer: function(f) {
                            return f.buffer;
                        },
                        uint8array: g,
                        nodebuffer: function(f) {
                            return i.newBufferFrom(f);
                        }
                    };
                    b.nodebuffer = {
                        string,
                        array: function(f) {
                            return a(f, new Array(f.length));
                        },
                        arraybuffer: function(f) {
                            return b.nodebuffer.uint8array(f).buffer;
                        },
                        uint8array: function(f) {
                            return a(f, new Uint8Array(f.length));
                        },
                        nodebuffer: g
                    };
                    l.transformTo = function(f, v) {
                        v = v || "";
                        if (!f) {
                            return v;
                        }
                        l.checkSupport(f);
                        const y = l.getTypeOf(v);
                        return b[y][f](v);
                    };
                    l.resolve = function(f) {
                        const y = [];
                        for(let v = f.split("/"), k = 0; k < v.length; k++){
                            const _ = v[k];
                            if (!(_ === "." || _ === "" && k !== 0 && k !== v.length - 1)) {
                                if (_ === "..") {
                                    y.pop();
                                } else {
                                    y.push(_);
                                }
                            }
                        }
                        return y.join("/");
                    };
                    l.getTypeOf = function(f) {
                        if (typeof f === "string") {
                            return "string";
                        }
                        const v = Object.prototype.toString.call(f);
                        if (v === "[object Array]") {
                            return "array";
                        }
                        if (o.nodebuffer && i.isBuffer(f)) {
                            return "nodebuffer";
                        }
                        if (o.uint8array && v === "[object Uint8Array]") {
                            return "uint8array";
                        }
                        if (o.arraybuffer && v === "[object ArrayBuffer]") {
                            return "arraybuffer";
                        }
                    };
                    l.checkSupport = function(f) {
                        if (!o[f.toLowerCase()]) {
                            throw new Error(`${f} is not supported by this platform`);
                        }
                    };
                    l.MAX_VALUE_16BITS = 65535;
                    l.MAX_VALUE_32BITS = -1;
                    l.pretty = function(f) {
                        let v;
                        let y;
                        let k = "";
                        for(y = 0; y < (f || "").length; y++){
                            k += `\\x${(v = f.charCodeAt(y)) < 16 ? "0" : ""}${v.toString(16).toUpperCase()}`;
                        }
                        return k;
                    };
                    l.delay = function(f, v, y) {
                        setImmediate(()=>{
                            f.apply(y || null, v || []);
                        });
                    };
                    l.inherits = function(f, v) {
                        function y() {}
                        y.prototype = v.prototype;
                        f.prototype = new y;
                    };
                    l.extend = function() {
                        let f;
                        let v;
                        const y = {};
                        for(f = 0; f < arguments.length; f++){
                            for(v in arguments[f]){
                                if (Object.prototype.hasOwnProperty.call(arguments[f], v) && y[v] === undefined) {
                                    y[v] = arguments[f][v];
                                }
                            }
                        }
                        return y;
                    };
                    l.prepareContent = function(f, v, y, k, _) {
                        return m.Promise.resolve(v).then((A)=>{
                            if (o.blob && (A instanceof Blob || [
                                "[object File]",
                                "[object Blob]"
                            ].indexOf(Object.prototype.toString.call(A)) !== -1)) {
                                if (Blob.prototype.arrayBuffer !== undefined) {
                                    return A.arrayBuffer();
                                }
                                if (typeof FileReader !== "undefined") {
                                    return new m.Promise(function(I, M) {
                                        const fileReader = new FileReader;
                                        fileReader.onload = function(L) {
                                            I(L.target.result);
                                        };
                                        fileReader.onerror = function(L) {
                                            M(L.target.error);
                                        };
                                        fileReader.readAsArrayBuffer(A);
                                    });
                                }
                                return m.Promise.reject(new Error(`${f} is a Blob, but we have no way of reading it.`));
                            }
                            return A;
                        }).then((A)=>{
                            const I = l.getTypeOf(A);
                            if (I) {
                                if (I === "arraybuffer") {
                                    A = l.transformTo("uint8array", A);
                                } else {
                                    if (I === "string") {
                                        if (_) {
                                            A = s.decode(A);
                                        } else if (y && k !== true) {
                                            A = ((M)=>x(M, o.uint8array ? new Uint8Array(M.length) : new Array(M.length)))(A);
                                        }
                                    }
                                }
                                return A;
                            }
                            return m.Promise.reject(new Error(`Can't read the data of '${f}'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?`));
                        });
                    };
                },
                {
                    "./base64": 1,
                    "./external": 6,
                    "./nodejsUtils": 14,
                    "./support": 30,
                    setimmediate: 54
                }
            ],
            33: [
                function(t, h, l) {
                    const o = t("./reader/readerFor");
                    const s = t("./utils");
                    const i = t("./signature");
                    const m = t("./zipEntry");
                    const g = t("./support");
                    function x(c) {
                        this.files = [];
                        this.loadOptions = c;
                    }
                    x.prototype = {
                        checkSignature: function(c) {
                            if (!this.reader.readAndCheckSignature(c)) {
                                this.reader.index -= 4;
                                const d = this.reader.readString(4);
                                throw new Error(`Corrupted zip or bug: unexpected signature (${s.pretty(d)}, expected ${s.pretty(c)})`);
                            }
                        },
                        isSignature: function(c, d) {
                            const index = this.reader.index;
                            this.reader.setIndex(c);
                            const b = this.reader.readString(4) === d;
                            this.reader.setIndex(index);
                            return b;
                        },
                        readBlockEndOfCentral: function() {
                            this.diskNumber = this.reader.readInt(2);
                            this.diskWithCentralDirStart = this.reader.readInt(2);
                            this.centralDirRecordsOnThisDisk = this.reader.readInt(2);
                            this.centralDirRecords = this.reader.readInt(2);
                            this.centralDirSize = this.reader.readInt(4);
                            this.centralDirOffset = this.reader.readInt(4);
                            this.zipCommentLength = this.reader.readInt(2);
                            const c = this.reader.readData(this.zipCommentLength);
                            const d = g.uint8array ? "uint8array" : "array";
                            const a = s.transformTo(d, c);
                            this.zipComment = this.loadOptions.decodeFileName(a);
                        },
                        readBlockZip64EndOfCentral: function() {
                            this.zip64EndOfCentralSize = this.reader.readInt(8);
                            this.reader.skip(4);
                            this.diskNumber = this.reader.readInt(4);
                            this.diskWithCentralDirStart = this.reader.readInt(4);
                            this.centralDirRecordsOnThisDisk = this.reader.readInt(8);
                            this.centralDirRecords = this.reader.readInt(8);
                            this.centralDirSize = this.reader.readInt(8);
                            this.centralDirOffset = this.reader.readInt(8);
                            this.zip64ExtensibleData = {};
                            let c;
                            let d;
                            let a;
                            for(const b = this.zip64EndOfCentralSize - 44; b > 0;){
                                c = this.reader.readInt(2);
                                d = this.reader.readInt(4);
                                a = this.reader.readData(d);
                                this.zip64ExtensibleData[c] = {
                                    id: c,
                                    length: d,
                                    value: a
                                };
                            }
                        },
                        readBlockZip64EndOfCentralLocator: function() {
                            this.diskWithZip64CentralDirStart = this.reader.readInt(4);
                            this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8);
                            this.disksCount = this.reader.readInt(4);
                            if (this.disksCount > 1) {
                                throw new Error("Multi-volumes zip are not supported");
                            }
                        },
                        readLocalFiles: function() {
                            let c;
                            let d;
                            for(c = 0; c < this.files.length; c++){
                                d = this.files[c];
                                this.reader.setIndex(d.localHeaderOffset);
                                this.checkSignature(i.LOCAL_FILE_HEADER);
                                d.readLocalPart(this.reader);
                                d.handleUTF8();
                                d.processAttributes();
                            }
                        },
                        readCentralDir: function() {
                            let c;
                            for(this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(i.CENTRAL_FILE_HEADER);){
                                (c = new m({
                                    zip64: this.zip64
                                }, this.loadOptions)).readCentralPart(this.reader);
                                this.files.push(c);
                            }
                            if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) {
                                throw new Error(`Corrupted zip or bug: expected ${this.centralDirRecords} records in central dir, got ${this.files.length}`);
                            }
                        },
                        readEndOfCentral: function() {
                            let c = this.reader.lastIndexOfSignature(i.CENTRAL_DIRECTORY_END);
                            if (c < 0) {
                                throw this.isSignature(0, i.LOCAL_FILE_HEADER) ? new Error("Corrupted zip: can't find end of central directory") : new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
                            }
                            this.reader.setIndex(c);
                            const d = c;
                            this.checkSignature(i.CENTRAL_DIRECTORY_END);
                            this.readBlockEndOfCentral();
                            if (this.diskNumber === s.MAX_VALUE_16BITS || this.diskWithCentralDirStart === s.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === s.MAX_VALUE_16BITS || this.centralDirRecords === s.MAX_VALUE_16BITS || this.centralDirSize === s.MAX_VALUE_32BITS || this.centralDirOffset === s.MAX_VALUE_32BITS) {
                                this.zip64 = true;
                                if ((c = this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) {
                                    throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
                                }
                                this.reader.setIndex(c);
                                this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
                                this.readBlockZip64EndOfCentralLocator();
                                if (!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, i.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(i.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) {
                                    throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
                                }
                                this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir);
                                this.checkSignature(i.ZIP64_CENTRAL_DIRECTORY_END);
                                this.readBlockZip64EndOfCentral();
                            }
                            let a = this.centralDirOffset + this.centralDirSize;
                            if (this.zip64) {
                                a += 20;
                                a += 12 + this.zip64EndOfCentralSize;
                            }
                            const b = d - a;
                            if (b > 0) {
                                if (!this.isSignature(d, i.CENTRAL_FILE_HEADER)) {
                                    this.reader.zero = b;
                                }
                            } else if (b < 0) {
                                throw new Error(`Corrupted zip: missing ${Math.abs(b)} bytes.`);
                            }
                        },
                        prepareReader: function(c) {
                            this.reader = o(c);
                        },
                        load: function(c) {
                            this.prepareReader(c);
                            this.readEndOfCentral();
                            this.readCentralDir();
                            this.readLocalFiles();
                        }
                    };
                    h.exports = x;
                },
                {
                    "./reader/readerFor": 22,
                    "./signature": 23,
                    "./support": 30,
                    "./utils": 32,
                    "./zipEntry": 34
                }
            ],
            34: [
                function(t, h, l) {
                    const o = t("./reader/readerFor");
                    const s = t("./utils");
                    const i = t("./compressedObject");
                    const m = t("./crc32");
                    const g = t("./utf8");
                    const x = t("./compressions");
                    const c = t("./support");
                    function d(a, b) {
                        this.options = a;
                        this.loadOptions = b;
                    }
                    d.prototype = {
                        isEncrypted: function() {
                            return (1 & this.bitFlag) == 1;
                        },
                        useUTF8: function() {
                            return (2048 & this.bitFlag) == 2048;
                        },
                        readLocalPart: function(a) {
                            let b;
                            let f;
                            a.skip(22);
                            this.fileNameLength = a.readInt(2);
                            f = a.readInt(2);
                            this.fileName = a.readData(this.fileNameLength);
                            a.skip(f);
                            if (this.compressedSize === -1 || this.uncompressedSize === -1) {
                                throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
                            }
                            if ((b = ((v)=>{
                                for(const y in x){
                                    if (Object.prototype.hasOwnProperty.call(x, y) && x[y].magic === v) {
                                        return x[y];
                                    }
                                }
                                return null;
                            })(this.compressionMethod)) === null) {
                                throw new Error(`Corrupted zip : compression ${s.pretty(this.compressionMethod)} unknown (inner file : ${s.transformTo("string", this.fileName)})`);
                            }
                            this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, b, a.readData(this.compressedSize));
                        },
                        readCentralPart: function(a) {
                            this.versionMadeBy = a.readInt(2);
                            a.skip(2);
                            this.bitFlag = a.readInt(2);
                            this.compressionMethod = a.readString(2);
                            this.date = a.readDate();
                            this.crc32 = a.readInt(4);
                            this.compressedSize = a.readInt(4);
                            this.uncompressedSize = a.readInt(4);
                            const b = a.readInt(2);
                            this.extraFieldsLength = a.readInt(2);
                            this.fileCommentLength = a.readInt(2);
                            this.diskNumberStart = a.readInt(2);
                            this.internalFileAttributes = a.readInt(2);
                            this.externalFileAttributes = a.readInt(4);
                            this.localHeaderOffset = a.readInt(4);
                            if (this.isEncrypted()) {
                                throw new Error("Encrypted zip are not supported");
                            }
                            a.skip(b);
                            this.readExtraFields(a);
                            this.parseZIP64ExtraField(a);
                            this.fileComment = a.readData(this.fileCommentLength);
                        },
                        processAttributes: function() {
                            this.unixPermissions = null;
                            this.dosPermissions = null;
                            const a = this.versionMadeBy >> 8;
                            this.dir = !!(16 & this.externalFileAttributes);
                            if (a == 0) {
                                this.dosPermissions = 63 & this.externalFileAttributes;
                            }
                            if (a == 3) {
                                this.unixPermissions = this.externalFileAttributes >> 16 & 65535;
                            }
                            if (!(this.dir || this.fileNameStr.slice(-1) !== "/")) {
                                this.dir = true;
                            }
                        },
                        parseZIP64ExtraField: function() {
                            if (this.extraFields[1]) {
                                const a = o(this.extraFields[1].value);
                                if (this.uncompressedSize === s.MAX_VALUE_32BITS) {
                                    this.uncompressedSize = a.readInt(8);
                                }
                                if (this.compressedSize === s.MAX_VALUE_32BITS) {
                                    this.compressedSize = a.readInt(8);
                                }
                                if (this.localHeaderOffset === s.MAX_VALUE_32BITS) {
                                    this.localHeaderOffset = a.readInt(8);
                                }
                                if (this.diskNumberStart === s.MAX_VALUE_32BITS) {
                                    this.diskNumberStart = a.readInt(4);
                                }
                            }
                        },
                        readExtraFields: function(a) {
                            let b;
                            let f;
                            let v;
                            const y = a.index + this.extraFieldsLength;
                            for(this.extraFields || (this.extraFields = {}); a.index + 4 < y;){
                                b = a.readInt(2);
                                f = a.readInt(2);
                                v = a.readData(f);
                                this.extraFields[b] = {
                                    id: b,
                                    length: f,
                                    value: v
                                };
                            }
                            a.setIndex(y);
                        },
                        handleUTF8: function() {
                            const a = c.uint8array ? "uint8array" : "array";
                            if (this.useUTF8()) {
                                this.fileNameStr = g.utf8decode(this.fileName);
                                this.fileCommentStr = g.utf8decode(this.fileComment);
                            } else {
                                const b = this.findExtraFieldUnicodePath();
                                if (b !== null) {
                                    this.fileNameStr = b;
                                } else {
                                    const f = s.transformTo(a, this.fileName);
                                    this.fileNameStr = this.loadOptions.decodeFileName(f);
                                }
                                const v = this.findExtraFieldUnicodeComment();
                                if (v !== null) {
                                    this.fileCommentStr = v;
                                } else {
                                    const y = s.transformTo(a, this.fileComment);
                                    this.fileCommentStr = this.loadOptions.decodeFileName(y);
                                }
                            }
                        },
                        findExtraFieldUnicodePath: function() {
                            const a = this.extraFields[28789];
                            if (a) {
                                const b = o(a.value);
                                if (b.readInt(1) !== 1 || m(this.fileName) !== b.readInt(4)) {
                                    return null;
                                }
                                return g.utf8decode(b.readData(a.length - 5));
                            }
                            return null;
                        },
                        findExtraFieldUnicodeComment: function() {
                            const a = this.extraFields[25461];
                            if (a) {
                                const b = o(a.value);
                                if (b.readInt(1) !== 1 || m(this.fileComment) !== b.readInt(4)) {
                                    return null;
                                }
                                return g.utf8decode(b.readData(a.length - 5));
                            }
                            return null;
                        }
                    };
                    h.exports = d;
                },
                {
                    "./compressedObject": 2,
                    "./compressions": 3,
                    "./crc32": 4,
                    "./reader/readerFor": 22,
                    "./support": 30,
                    "./utf8": 31,
                    "./utils": 32
                }
            ],
            35: [
                function(t, h, l) {
                    function o(b, f, v) {
                        this.name = b;
                        this.dir = v.dir;
                        this.date = v.date;
                        this.comment = v.comment;
                        this.unixPermissions = v.unixPermissions;
                        this.dosPermissions = v.dosPermissions;
                        this._data = f;
                        this._dataBinary = v.binary;
                        this.options = {
                            compression: v.compression,
                            compressionOptions: v.compressionOptions
                        };
                    }
                    const s = t("./stream/StreamHelper");
                    const i = t("./stream/DataWorker");
                    const m = t("./utf8");
                    const g = t("./compressedObject");
                    const x = t("./stream/GenericWorker");
                    o.prototype = {
                        internalStream: function(b) {
                            let f = null;
                            let v = "string";
                            try {
                                if (!b) {
                                    throw new Error("No output type specified.");
                                }
                                const y = (v = b.toLowerCase()) === "string" || v === "text";
                                if (!(v !== "binarystring" && v !== "text")) {
                                    v = "string";
                                }
                                f = this._decompressWorker();
                                const k = !this._dataBinary;
                                if (k && !y) {
                                    f = f.pipe(new m.Utf8EncodeWorker);
                                }
                                if (!k && y) {
                                    f = f.pipe(new m.Utf8DecodeWorker);
                                }
                            } catch (error) {
                                (f = new x("error")).error(error);
                            }
                            return new s(f, v, "");
                        },
                        async: function(b, f) {
                            return this.internalStream(b).accumulate(f);
                        },
                        nodeStream: function(b, f) {
                            return this.internalStream(b || "nodebuffer").toNodejsStream(f);
                        },
                        _compressWorker: function(b, f) {
                            if (this._data instanceof g && this._data.compression.magic === b.magic) {
                                return this._data.getCompressedWorker();
                            }
                            let v = this._decompressWorker();
                            if (!this._dataBinary) {
                                v = v.pipe(new m.Utf8EncodeWorker);
                            }
                            return g.createWorkerFrom(v, b, f);
                        },
                        _decompressWorker: function() {
                            if (this._data instanceof g) {
                                return this._data.getContentWorker();
                            }
                            if (this._data instanceof x) {
                                return this._data;
                            }
                            return new i(this._data);
                        }
                    };
                    for(let c = [
                        "asText",
                        "asBinary",
                        "asNodeBuffer",
                        "asUint8Array",
                        "asArrayBuffer"
                    ], d = function() {
                        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
                    }, a = 0; a < c.length; a++){
                        o.prototype[c[a]] = d;
                    }
                    h.exports = o;
                },
                {
                    "./compressedObject": 2,
                    "./stream/DataWorker": 27,
                    "./stream/GenericWorker": 28,
                    "./stream/StreamHelper": 29,
                    "./utf8": 31
                }
            ],
            36: [
                function(t, h, l) {
                    ((o)=>{
                        let s;
                        let i;
                        const m = o.MutationObserver || o.WebKitMutationObserver;
                        if (m) {
                            let g = 0;
                            const x = new m(b);
                            const c = o.document.createTextNode("");
                            x.observe(c, {
                                characterData: true
                            });
                            s = function() {
                                c.data = g = ++g % 2;
                            };
                        } else if (o.setImmediate || o.MessageChannel === undefined) {
                            s = "document" in o && "onreadystatechange" in o.document.createElement("script") ? function() {
                                let f = o.document.createElement("script");
                                f.onreadystatechange = function() {
                                    b();
                                    f.onreadystatechange = null;
                                    f.parentNode.removeChild(f);
                                    f = null;
                                };
                                o.document.documentElement.appendChild(f);
                            } : function() {
                                setTimeout(b, 0);
                            };
                        } else {
                            const d = new o.MessageChannel;
                            d.port1.onmessage = b;
                            s = function() {
                                d.port2.postMessage(0);
                            };
                        }
                        var a = [];
                        function b() {
                            let f;
                            let v;
                            i = true;
                            for(let y = a.length; y;){
                                v = a;
                                a = [];
                                for(f = -1; ++f < y;){
                                    v[f]();
                                }
                                y = a.length;
                            }
                            i = false;
                        }
                        h.exports = function(f) {
                            if (!(a.push(f) !== 1 || i)) {
                                s();
                            }
                        };
                    })(typeof o_1 !== "undefined" ? o_1 : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
                },
                {}
            ],
            37: [
                function(t, h, l) {
                    const o = t("immediate");
                    function s() {}
                    const i = {};
                    const m = [
                        "REJECTED"
                    ];
                    const g = [
                        "FULFILLED"
                    ];
                    const x = [
                        "PENDING"
                    ];
                    class c {
                        constructor(y){
                            if (typeof y !== "function") {
                                throw new TypeError("resolver must be a function");
                            }
                            this.state = x;
                            this.queue = [];
                            this.outcome = undefined;
                            if (y !== s) {
                                f(this, y);
                            }
                        }
                        catch(y) {
                            return this.then(null, y);
                        }
                        then(y, k) {
                            if (typeof y !== "function" && this.state === g || typeof k !== "function" && this.state === m) {
                                return this;
                            }
                            const _ = new this.constructor(s);
                            if (this.state !== x) {
                                a(_, this.state === g ? y : k, this.outcome);
                            } else {
                                this.queue.push(new d(_, y, k));
                            }
                            return _;
                        }
                        static resolve(y) {
                            if (y instanceof this) {
                                return y;
                            }
                            return i.resolve(new this(s), y);
                        }
                        static reject(y) {
                            const k = new this(s);
                            return i.reject(k, y);
                        }
                        static all(y) {
                            const _this = this;
                            if (Object.prototype.toString.call(y) !== "[object Array]") {
                                return this.reject(new TypeError("must be an array"));
                            }
                            const y_length = y.length;
                            let A = false;
                            if (!y_length) {
                                return this.resolve([]);
                            }
                            const I = new Array(y_length);
                            let M = 0;
                            for(var R = -1, L = new this(s); ++R < y_length;){
                                B(y[R], R);
                            }
                            return L;
                            function B(O, V) {
                                _this.resolve(O).then((j)=>{
                                    I[V] = j;
                                    if (!(++M !== y_length || A)) {
                                        A = true;
                                        i.resolve(L, I);
                                    }
                                }, (j)=>{
                                    if (!A) {
                                        A = true;
                                        i.reject(L, j);
                                    }
                                });
                            }
                        }
                        static race(y) {
                            const _this = this;
                            if (Object.prototype.toString.call(y) !== "[object Array]") {
                                return this.reject(new TypeError("must be an array"));
                            }
                            const y_length = y.length;
                            let A = false;
                            if (!y_length) {
                                return this.resolve([]);
                            }
                            for(var I = -1, M = new this(s); ++I < y_length;){
                                R = y[I];
                                _this.resolve(R).then((L)=>{
                                    if (!A) {
                                        A = true;
                                        i.resolve(M, L);
                                    }
                                }, (L)=>{
                                    if (!A) {
                                        A = true;
                                        i.reject(M, L);
                                    }
                                });
                            }
                            var R;
                            return M;
                        }
                    }
                    class d {
                        constructor(y, k, _){
                            this.promise = y;
                            if (typeof k === "function") {
                                this.onFulfilled = k;
                                this.callFulfilled = this.otherCallFulfilled;
                            }
                            if (typeof _ === "function") {
                                this.onRejected = _;
                                this.callRejected = this.otherCallRejected;
                            }
                        }
                        callFulfilled(y) {
                            i.resolve(this.promise, y);
                        }
                        otherCallFulfilled(y) {
                            a(this.promise, this.onFulfilled, y);
                        }
                        callRejected(y) {
                            i.reject(this.promise, y);
                        }
                        otherCallRejected(y) {
                            a(this.promise, this.onRejected, y);
                        }
                    }
                    function a(y, k, _) {
                        o(function() {
                            let A;
                            try {
                                A = k(_);
                            } catch (error) {
                                return i.reject(y, error);
                            }
                            if (A === y) {
                                i.reject(y, new TypeError("Cannot resolve promise with itself"));
                            } else {
                                i.resolve(y, A);
                            }
                        });
                    }
                    function b(y) {
                        const k = y && y.then;
                        if (y && (typeof y === "object" || typeof y === "function") && typeof k === "function") {
                            return function() {
                                k.apply(y, arguments);
                            };
                        }
                    }
                    function f(y, k) {
                        let _ = false;
                        function A(R) {
                            if (!_) {
                                _ = true;
                                i.reject(y, R);
                            }
                        }
                        function I(R) {
                            if (!_) {
                                _ = true;
                                i.resolve(y, R);
                            }
                        }
                        const M = v(()=>{
                            k(I, A);
                        });
                        if (M.status === "error") {
                            A(M.value);
                        }
                    }
                    function v(y, k) {
                        const _ = {};
                        try {
                            _.value = y(k);
                            _.status = "success";
                        } catch (error) {
                            _.status = "error";
                            _.value = error;
                        }
                        return _;
                    }
                    (h.exports = c).prototype.finally = function(y) {
                        if (typeof y !== "function") {
                            return this;
                        }
                        const constructor = this.constructor;
                        return this.then((_)=>constructor.resolve(y()).then(()=>_), (_)=>constructor.resolve(y()).then(()=>{
                                throw _;
                            }));
                    };
                    i.resolve = function(y, k) {
                        const _ = v(b, k);
                        if (_.status === "error") {
                            return i.reject(y, _.value);
                        }
                        const __value = _.value;
                        if (__value) {
                            f(y, __value);
                        } else {
                            y.state = g;
                            y.outcome = k;
                            for(let I = -1, M = y.queue.length; ++I < M;){
                                y.queue[I].callFulfilled(k);
                            }
                        }
                        return y;
                    };
                    i.reject = function(y, k) {
                        y.state = m;
                        y.outcome = k;
                        for(let _ = -1, A = y.queue.length; ++_ < A;){
                            y.queue[_].callRejected(k);
                        }
                        return y;
                    };
                },
                {
                    immediate: 36
                }
            ],
            38: [
                function(t, h, l) {
                    const o = {};
                    t("./lib/utils/common").assign(o, t("./lib/deflate"), t("./lib/inflate"), t("./lib/zlib/constants"));
                    h.exports = o;
                },
                {
                    "./lib/deflate": 39,
                    "./lib/inflate": 40,
                    "./lib/utils/common": 41,
                    "./lib/zlib/constants": 44
                }
            ],
            39: [
                function(t, h, l) {
                    const o = t("./zlib/deflate");
                    const s = t("./utils/common");
                    const i = t("./utils/strings");
                    const m = t("./zlib/messages");
                    const g = t("./zlib/zstream");
                    const toString = Object.prototype.toString;
                    const c = 0;
                    const level = -1;
                    const strategy = 0;
                    const method = 8;
                    class f {
                        constructor(y){
                            if (!(this instanceof f)) {
                                return new f(y);
                            }
                            this.options = s.assign({
                                level,
                                method,
                                chunkSize: 16384,
                                windowBits: 15,
                                memLevel: 8,
                                strategy,
                                to: ""
                            }, y || {});
                            const k = this.options;
                            if (k.raw && k.windowBits > 0) {
                                k.windowBits = -k.windowBits;
                            } else if (k.gzip && k.windowBits > 0 && k.windowBits < 16) {
                                k.windowBits += 16;
                            }
                            this.err = 0;
                            this.msg = "";
                            this.ended = false;
                            this.chunks = [];
                            this.strm = new g;
                            this.strm.avail_out = 0;
                            let _ = o.deflateInit2(this.strm, k.level, k.method, k.windowBits, k.memLevel, k.strategy);
                            if (_ !== c) {
                                throw new Error(m[_]);
                            }
                            if (k.header) {
                                o.deflateSetHeader(this.strm, k.header);
                            }
                            if (k.dictionary) {
                                let A;
                                A = typeof k.dictionary === "string" ? i.string2buf(k.dictionary) : toString.call(k.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(k.dictionary) : k.dictionary;
                                if ((_ = o.deflateSetDictionary(this.strm, A)) !== c) {
                                    throw new Error(m[_]);
                                }
                                this._dict_set = true;
                            }
                        }
                        push(y, k) {
                            let _;
                            let A;
                            const strm = this.strm;
                            const chunkSize = this.options.chunkSize;
                            if (this.ended) {
                                return false;
                            }
                            A = k === ~~k ? k : k === true ? 4 : 0;
                            if (typeof y === "string") {
                                strm.input = i.string2buf(y);
                            } else if (toString.call(y) === "[object ArrayBuffer]") {
                                strm.input = new Uint8Array(y);
                            } else {
                                strm.input = y;
                            }
                            strm.next_in = 0;
                            strm.avail_in = strm.input.length;
                            do {
                                if (strm.avail_out === 0) {
                                    strm.output = new s.Buf8(chunkSize);
                                    strm.next_out = 0;
                                    strm.avail_out = chunkSize;
                                }
                                if ((_ = o.deflate(strm, A)) !== 1 && _ !== c) {
                                    this.onEnd(_);
                                    return !(this.ended = true);
                                }
                                if (!(strm.avail_out !== 0 && (strm.avail_in !== 0 || A !== 4 && A !== 2))) {
                                    if (this.options.to === "string") {
                                        this.onData(i.buf2binstring(s.shrinkBuf(strm.output, strm.next_out)));
                                    } else {
                                        this.onData(s.shrinkBuf(strm.output, strm.next_out));
                                    }
                                }
                            }while ((strm.avail_in > 0 || strm.avail_out === 0) && _ !== 1)
                            if (A === 4) {
                                _ = o.deflateEnd(this.strm);
                                this.onEnd(_);
                                this.ended = true;
                                return _ === c;
                            }
                            return A !== 2 || (this.onEnd(c), !(strm.avail_out = 0));
                        }
                        onData(y) {
                            this.chunks.push(y);
                        }
                        onEnd(y) {
                            if (y === c) {
                                if (this.options.to === "string") {
                                    this.result = this.chunks.join("");
                                } else {
                                    this.result = s.flattenChunks(this.chunks);
                                }
                            }
                            this.chunks = [];
                            this.err = y;
                            this.msg = this.strm.msg;
                        }
                    }
                    function v(y, k) {
                        const _ = new f(k);
                        _.push(y, true);
                        if (_.err) {
                            throw _.msg || m[_.err];
                        }
                        return _.result;
                    }
                    l.Deflate = f;
                    l.deflate = v;
                    l.deflateRaw = function(y, k) {
                        k = k || {};
                        k.raw = true;
                        return v(y, k);
                    };
                    l.gzip = function(y, k) {
                        k = k || {};
                        k.gzip = true;
                        return v(y, k);
                    };
                },
                {
                    "./utils/common": 41,
                    "./utils/strings": 42,
                    "./zlib/deflate": 46,
                    "./zlib/messages": 51,
                    "./zlib/zstream": 53
                }
            ],
            40: [
                function(t, h, l) {
                    const o = t("./zlib/inflate");
                    const s = t("./utils/common");
                    const i = t("./utils/strings");
                    const m = t("./zlib/constants");
                    const g = t("./zlib/messages");
                    const x = t("./zlib/zstream");
                    const c = t("./zlib/gzheader");
                    const toString = Object.prototype.toString;
                    class a {
                        constructor(f){
                            if (!(this instanceof a)) {
                                return new a(f);
                            }
                            this.options = s.assign({
                                chunkSize: 16384,
                                windowBits: 0,
                                to: ""
                            }, f || {});
                            const v = this.options;
                            if (v.raw && v.windowBits >= 0 && v.windowBits < 16) {
                                v.windowBits = -v.windowBits;
                                if (v.windowBits === 0) {
                                    v.windowBits = -15;
                                }
                            }
                            if (!(!(v.windowBits >= 0 && v.windowBits < 16) || f && f.windowBits)) {
                                v.windowBits += 32;
                            }
                            if (v.windowBits > 15 && v.windowBits < 48 && !(15 & v.windowBits)) {
                                v.windowBits |= 15;
                            }
                            this.err = 0;
                            this.msg = "";
                            this.ended = false;
                            this.chunks = [];
                            this.strm = new x;
                            this.strm.avail_out = 0;
                            const y = o.inflateInit2(this.strm, v.windowBits);
                            if (y !== m.Z_OK) {
                                throw new Error(g[y]);
                            }
                            this.header = new c;
                            o.inflateGetHeader(this.strm, this.header);
                        }
                        push(f, v) {
                            let y;
                            let k;
                            let _;
                            let A;
                            let I;
                            let M;
                            const strm = this.strm;
                            const chunkSize = this.options.chunkSize;
                            const dictionary = this.options.dictionary;
                            let O = false;
                            if (this.ended) {
                                return false;
                            }
                            k = v === ~~v ? v : v === true ? m.Z_FINISH : m.Z_NO_FLUSH;
                            if (typeof f === "string") {
                                strm.input = i.binstring2buf(f);
                            } else if (toString.call(f) === "[object ArrayBuffer]") {
                                strm.input = new Uint8Array(f);
                            } else {
                                strm.input = f;
                            }
                            strm.next_in = 0;
                            strm.avail_in = strm.input.length;
                            do {
                                if (strm.avail_out === 0) {
                                    strm.output = new s.Buf8(chunkSize);
                                    strm.next_out = 0;
                                    strm.avail_out = chunkSize;
                                }
                                if ((y = o.inflate(strm, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && dictionary) {
                                    M = typeof dictionary === "string" ? i.string2buf(dictionary) : toString.call(dictionary) === "[object ArrayBuffer]" ? new Uint8Array(dictionary) : dictionary;
                                    y = o.inflateSetDictionary(this.strm, M);
                                }
                                if (y === m.Z_BUF_ERROR && O === true) {
                                    y = m.Z_OK;
                                    O = false;
                                }
                                if (y !== m.Z_STREAM_END && y !== m.Z_OK) {
                                    this.onEnd(y);
                                    return !(this.ended = true);
                                }
                                if (strm.next_out) {
                                    if (!(strm.avail_out !== 0 && y !== m.Z_STREAM_END && (strm.avail_in !== 0 || k !== m.Z_FINISH && k !== m.Z_SYNC_FLUSH))) {
                                        if (this.options.to === "string") {
                                            _ = i.utf8border(strm.output, strm.next_out);
                                            A = strm.next_out - _;
                                            I = i.buf2string(strm.output, _);
                                            strm.next_out = A;
                                            strm.avail_out = chunkSize - A;
                                            if (A) {
                                                s.arraySet(strm.output, strm.output, _, A, 0);
                                            }
                                            this.onData(I);
                                        } else {
                                            this.onData(s.shrinkBuf(strm.output, strm.next_out));
                                        }
                                    }
                                }
                                if (strm.avail_in === 0 && strm.avail_out === 0) {
                                    O = true;
                                }
                            }while ((strm.avail_in > 0 || strm.avail_out === 0) && y !== m.Z_STREAM_END)
                            if (y === m.Z_STREAM_END) {
                                k = m.Z_FINISH;
                            }
                            if (k === m.Z_FINISH) {
                                y = o.inflateEnd(this.strm);
                                this.onEnd(y);
                                this.ended = true;
                                return y === m.Z_OK;
                            }
                            return k !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK), !(strm.avail_out = 0));
                        }
                        onData(f) {
                            this.chunks.push(f);
                        }
                        onEnd(f) {
                            if (f === m.Z_OK) {
                                if (this.options.to === "string") {
                                    this.result = this.chunks.join("");
                                } else {
                                    this.result = s.flattenChunks(this.chunks);
                                }
                            }
                            this.chunks = [];
                            this.err = f;
                            this.msg = this.strm.msg;
                        }
                    }
                    function b(f, v) {
                        const y = new a(v);
                        y.push(f, true);
                        if (y.err) {
                            throw y.msg || g[y.err];
                        }
                        return y.result;
                    }
                    l.Inflate = a;
                    l.inflate = b;
                    l.inflateRaw = function(f, v) {
                        v = v || {};
                        v.raw = true;
                        return b(f, v);
                    };
                    l.ungzip = b;
                },
                {
                    "./utils/common": 41,
                    "./utils/strings": 42,
                    "./zlib/constants": 44,
                    "./zlib/gzheader": 47,
                    "./zlib/inflate": 49,
                    "./zlib/messages": 51,
                    "./zlib/zstream": 53
                }
            ],
            41: [
                function(t, h, l) {
                    const o = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
                    l.assign = function(m) {
                        for(const g = Array.prototype.slice.call(arguments, 1); g.length;){
                            const x = g.shift();
                            if (x) {
                                if (typeof x !== "object") {
                                    throw new TypeError(`${x}must be non-object`);
                                }
                                for(const c in x){
                                    if (x.hasOwnProperty(c)) {
                                        m[c] = x[c];
                                    }
                                }
                            }
                        }
                        return m;
                    };
                    l.shrinkBuf = function(m, g) {
                        if (m.length === g) {
                            return m;
                        }
                        if (m.subarray) {
                            return m.subarray(0, g);
                        }
                        m.length = g;
                        return m;
                    };
                    const s = {
                        arraySet: function(m, g, x, c, d) {
                            if (g.subarray && m.subarray) {
                                m.set(g.subarray(x, x + c), d);
                            } else {
                                for(let a = 0; a < c; a++){
                                    m[d + a] = g[x + a];
                                }
                            }
                        },
                        flattenChunks: function(m) {
                            let g;
                            let x;
                            let d;
                            let a;
                            let b;
                            let c = 0;
                            g = 0;
                            for(x = m.length; g < x; g++){
                                c += m[g].length;
                            }
                            b = new Uint8Array(c);
                            d = 0;
                            g = 0;
                            for(x = m.length; g < x; g++){
                                a = m[g];
                                b.set(a, d);
                                d += a.length;
                            }
                            return b;
                        }
                    };
                    const i = {
                        arraySet: function(m, g, x, c, d) {
                            for(let a = 0; a < c; a++){
                                m[d + a] = g[x + a];
                            }
                        },
                        flattenChunks: function(m) {
                            return Array.prototype.concat.apply([], m);
                        }
                    };
                    l.setTyped = function(m) {
                        if (m) {
                            l.Buf8 = Uint8Array;
                            l.Buf16 = Uint16Array;
                            l.Buf32 = Int32Array;
                            l.assign(l, s);
                        } else {
                            l.Buf8 = Array;
                            l.Buf16 = Array;
                            l.Buf32 = Array;
                            l.assign(l, i);
                        }
                    };
                    l.setTyped(o);
                },
                {}
            ],
            42: [
                function(t, h, l) {
                    const o = t("./common");
                    let s = true;
                    let i = true;
                    try {
                        String.fromCharCode.apply(null, [
                            0
                        ]);
                    } catch  {
                        s = false;
                    }
                    try {
                        String.fromCharCode.apply(null, new Uint8Array(1));
                    } catch  {
                        i = false;
                    }
                    const m = new o.Buf8(256);
                    for(let g = 0; g < 256; g++){
                        m[g] = g >= 252 ? 6 : g >= 248 ? 5 : g >= 240 ? 4 : g >= 224 ? 3 : g >= 192 ? 2 : 1;
                    }
                    function x(c, d) {
                        if (d < 65537 && (c.subarray && i || !c.subarray && s)) {
                            return String.fromCharCode.apply(null, o.shrinkBuf(c, d));
                        }
                        let a = "";
                        for(let b = 0; b < d; b++){
                            a += String.fromCharCode(c[b]);
                        }
                        return a;
                    }
                    m[254] = m[254] = 1;
                    l.string2buf = function(c) {
                        let d;
                        let a;
                        let b;
                        let f;
                        let v;
                        const c_length = c.length;
                        let k = 0;
                        for(f = 0; f < c_length; f++){
                            if ((64512 & (a = c.charCodeAt(f))) == 55296 && f + 1 < c_length && (64512 & (b = c.charCodeAt(f + 1))) == 56320) {
                                a = 65536 + (a - 55296 << 10) + (b - 56320);
                                f++;
                            }
                            k += a < 128 ? 1 : a < 2048 ? 2 : a < 65536 ? 3 : 4;
                        }
                        d = new o.Buf8(k);
                        for(f = v = 0; v < k; f++){
                            if ((64512 & (a = c.charCodeAt(f))) == 55296 && f + 1 < c_length && (64512 & (b = c.charCodeAt(f + 1))) == 56320) {
                                a = 65536 + (a - 55296 << 10) + (b - 56320);
                                f++;
                            }
                            if (a < 128) {
                                d[v++] = a;
                            } else {
                                if (a < 2048) {
                                    d[v++] = 192 | a >>> 6;
                                } else {
                                    if (a < 65536) {
                                        d[v++] = 224 | a >>> 12;
                                    } else {
                                        d[v++] = 240 | a >>> 18;
                                        d[v++] = 128 | a >>> 12 & 63;
                                    }
                                    d[v++] = 128 | a >>> 6 & 63;
                                }
                                d[v++] = 128 | 63 & a;
                            }
                        }
                        return d;
                    };
                    l.buf2binstring = function(c) {
                        return x(c, c.length);
                    };
                    l.binstring2buf = function(c) {
                        const d = new o.Buf8(c.length);
                        for(let a = 0, b = d.length; a < b; a++){
                            d[a] = c.charCodeAt(a);
                        }
                        return d;
                    };
                    l.buf2string = function(c, d) {
                        let a;
                        let b;
                        let f;
                        let v;
                        const y = d || c.length;
                        const k = new Array(2 * y);
                        for(a = b = 0; a < y;){
                            if ((f = c[a++]) < 128) {
                                k[b++] = f;
                            } else if ((v = m[f]) > 4) {
                                k[b++] = 65533;
                                a += v - 1;
                            } else {
                                for(f &= v === 2 ? 31 : v === 3 ? 15 : 7; v > 1 && a < y;){
                                    f = f << 6 | 63 & c[a++];
                                    v--;
                                }
                                if (v > 1) {
                                    k[b++] = 65533;
                                } else if (f < 65536) {
                                    k[b++] = f;
                                } else {
                                    f -= 65536;
                                    k[b++] = 55296 | f >> 10 & 1023;
                                    k[b++] = 56320 | 1023 & f;
                                }
                            }
                        }
                        return x(k, b);
                    };
                    l.utf8border = function(c, d) {
                        let a;
                        if ((d = d || c.length) > c.length) {
                            d = c.length;
                        }
                        for(a = d - 1; a >= 0 && (192 & c[a]) == 128;){
                            a--;
                        }
                        if (a < 0 || a === 0) {
                            return d;
                        }
                        if (a + m[c[a]] > d) {
                            return a;
                        }
                        return d;
                    };
                },
                {
                    "./common": 41
                }
            ],
            43: [
                function(t, h, l) {
                    h.exports = function(o, s, i, m) {
                        let g = 65535 & o | 0;
                        let x = o >>> 16 & 65535 | 0;
                        let c = 0;
                        while(i !== 0){
                            for(i -= c = i > 2000 ? 2000 : i; x = x + (g = g + s[m++] | 0) | 0, --c;);
                            g %= 65521;
                            x %= 65521;
                        }
                        return g | x << 16 | 0;
                    };
                },
                {}
            ],
            44: [
                function(t, h, l) {
                    h.exports = {
                        Z_NO_FLUSH: 0,
                        Z_PARTIAL_FLUSH: 1,
                        Z_SYNC_FLUSH: 2,
                        Z_FULL_FLUSH: 3,
                        Z_FINISH: 4,
                        Z_BLOCK: 5,
                        Z_TREES: 6,
                        Z_OK: 0,
                        Z_STREAM_END: 1,
                        Z_NEED_DICT: 2,
                        Z_ERRNO: -1,
                        Z_STREAM_ERROR: -2,
                        Z_DATA_ERROR: -3,
                        Z_BUF_ERROR: -5,
                        Z_NO_COMPRESSION: 0,
                        Z_BEST_SPEED: 1,
                        Z_BEST_COMPRESSION: 9,
                        Z_DEFAULT_COMPRESSION: -1,
                        Z_FILTERED: 1,
                        Z_HUFFMAN_ONLY: 2,
                        Z_RLE: 3,
                        Z_FIXED: 4,
                        Z_DEFAULT_STRATEGY: 0,
                        Z_BINARY: 0,
                        Z_TEXT: 1,
                        Z_UNKNOWN: 2,
                        Z_DEFLATED: 8
                    };
                },
                {}
            ],
            45: [
                function(t, h, l) {
                    const o = (()=>{
                        let s;
                        const i = [];
                        for(let m = 0; m < 256; m++){
                            s = m;
                            for(let g = 0; g < 8; g++){
                                s = 1 & s ? 3988292384 ^ s >>> 1 : s >>> 1;
                            }
                            i[m] = s;
                        }
                        return i;
                    })();
                    h.exports = function(s, i, m, g) {
                        const x = o;
                        const c = g + m;
                        s ^= -1;
                        for(let d = g; d < c; d++){
                            s = s >>> 8 ^ x[255 & (s ^ i[d])];
                        }
                        return -1 ^ s;
                    };
                },
                {}
            ],
            46: [
                function(t, h, l) {
                    let o;
                    const s = t("../utils/common");
                    const i = t("./trees");
                    const m = t("./adler32");
                    const g = t("./crc32");
                    const x = t("./messages");
                    const c = 0;
                    const d = 4;
                    const a = 0;
                    const b = -2;
                    const f = -1;
                    const v = 4;
                    const y = 2;
                    const k = 8;
                    const _ = 9;
                    const A = 286;
                    const I = 30;
                    const M = 19;
                    const R = 2 * A + 1;
                    const L = 15;
                    const B = 3;
                    const O = 258;
                    const V = O + B + 1;
                    const j = 42;
                    const D = 113;
                    const u = 1;
                    const w = 2;
                    const C = 3;
                    const E = 4;
                    function H(p, Z) {
                        p.msg = x[Z];
                        return Z;
                    }
                    function P(p) {
                        return (p << 1) - (p > 4 ? 9 : 0);
                    }
                    function U(p) {
                        for(let Z = p.length; --Z >= 0;){
                            p[Z] = 0;
                        }
                    }
                    function F(p) {
                        const p_state = p.state;
                        let Z_pending = p_state.pending;
                        if (Z_pending > p.avail_out) {
                            Z_pending = p.avail_out;
                        }
                        if (Z_pending !== 0) {
                            s.arraySet(p.output, p_state.pending_buf, p_state.pending_out, Z_pending, p.next_out);
                            p.next_out += Z_pending;
                            p_state.pending_out += Z_pending;
                            p.total_out += Z_pending;
                            p.avail_out -= Z_pending;
                            p_state.pending -= Z_pending;
                            if (p_state.pending === 0) {
                                p_state.pending_out = 0;
                            }
                        }
                    }
                    function T(p, Z) {
                        i._tr_flush_block(p, p.block_start >= 0 ? p.block_start : -1, p.strstart - p.block_start, Z);
                        p.block_start = p.strstart;
                        F(p.strm);
                    }
                    function J(p, Z) {
                        p.pending_buf[p.pending++] = Z;
                    }
                    function Q(p, Z) {
                        p.pending_buf[p.pending++] = Z >>> 8 & 255;
                        p.pending_buf[p.pending++] = 255 & Z;
                    }
                    function X(p, Z) {
                        let W;
                        let N;
                        let p_max_chain_length = p.max_chain_length;
                        let p_strstart = p.strstart;
                        let p_prev_length = p.prev_length;
                        let p_nice_match = p.nice_match;
                        const $ = p.strstart > p.w_size - V ? p.strstart - (p.w_size - V) : 0;
                        const { window, w_mask, prev } = p;
                        const re = p.strstart + O;
                        let me = window[p_strstart + p_prev_length - 1];
                        let oe = window[p_strstart + p_prev_length];
                        if (p.prev_length >= p.good_match) {
                            p_max_chain_length >>= 2;
                        }
                        if (p_nice_match > p.lookahead) {
                            p_nice_match = p.lookahead;
                        }
                        do {
                            if (window[(W = Z) + p_prev_length] === oe && window[W + p_prev_length - 1] === me && window[W] === window[p_strstart] && window[++W] === window[p_strstart + 1]) {
                                p_strstart += 2;
                                W++;
                                do ;
                                while (window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && window[++p_strstart] === window[++W] && p_strstart < re)
                                N = O - (re - p_strstart);
                                p_strstart = re - O;
                                if (p_prev_length < N) {
                                    p.match_start = Z;
                                    if (p_nice_match <= (p_prev_length = N)) {
                                        break;
                                    }
                                    me = window[p_strstart + p_prev_length - 1];
                                    oe = window[p_strstart + p_prev_length];
                                }
                            }
                        }while ((Z = prev[Z & w_mask]) > $ && --p_max_chain_length != 0)
                        if (p_prev_length <= p.lookahead) {
                            return p_prev_length;
                        }
                        return p.lookahead;
                    }
                    function le(p) {
                        let Z;
                        let W;
                        let N;
                        let S;
                        let z;
                        let q;
                        let K;
                        let $;
                        let Y;
                        let te;
                        const p_w_size = p.w_size;
                        do {
                            S = p.window_size - p.lookahead - p.strstart;
                            if (p.strstart >= p_w_size + (p_w_size - V)) {
                                s.arraySet(p.window, p.window, p_w_size, p_w_size, 0);
                                p.match_start -= p_w_size;
                                p.strstart -= p_w_size;
                                p.block_start -= p_w_size;
                                for(Z = W = p.hash_size; N = p.head[--Z], p.head[Z] = p_w_size <= N ? N - p_w_size : 0, --W;);
                                for(Z = W = p_w_size; N = p.prev[--Z], p.prev[Z] = p_w_size <= N ? N - p_w_size : 0, --W;);
                                S += p_w_size;
                            }
                            if (p.strm.avail_in === 0) {
                                break;
                            }
                            q = p.strm;
                            K = p.window;
                            $ = p.strstart + p.lookahead;
                            Y = S;
                            te = undefined;
                            te = q.avail_in;
                            if (Y < te) {
                                te = Y;
                            }
                            W = te === 0 ? 0 : (q.avail_in -= te, s.arraySet(K, q.input, q.next_in, te, $), q.state.wrap === 1 ? q.adler = m(q.adler, K, te, $) : q.state.wrap === 2 && (q.adler = g(q.adler, K, te, $)), q.next_in += te, q.total_in += te, te);
                            p.lookahead += W;
                            if (p.lookahead + p.insert >= B) {
                                z = p.strstart - p.insert;
                                p.ins_h = p.window[z];
                                for(p.ins_h = (p.ins_h << p.hash_shift ^ p.window[z + 1]) & p.hash_mask; p.insert && (p.ins_h = (p.ins_h << p.hash_shift ^ p.window[z + B - 1]) & p.hash_mask, p.prev[z & p.w_mask] = p.head[p.ins_h], p.head[p.ins_h] = z, z++, p.insert--, !(p.lookahead + p.insert < B)););
                            }
                        }while (p.lookahead < V && p.strm.avail_in !== 0)
                    }
                    function fe(p, Z) {
                        let W;
                        let N;
                        while(true){
                            if (p.lookahead < V) {
                                le(p);
                                if (p.lookahead < V && Z === c) {
                                    return u;
                                }
                                if (p.lookahead === 0) {
                                    break;
                                }
                            }
                            W = 0;
                            if (p.lookahead >= B) {
                                p.ins_h = (p.ins_h << p.hash_shift ^ p.window[p.strstart + B - 1]) & p.hash_mask;
                                W = p.prev[p.strstart & p.w_mask] = p.head[p.ins_h];
                                p.head[p.ins_h] = p.strstart;
                            }
                            if (W !== 0 && p.strstart - W <= p.w_size - V) {
                                p.match_length = X(p, W);
                            }
                            if (p.match_length >= B) {
                                N = i._tr_tally(p, p.strstart - p.match_start, p.match_length - B);
                                p.lookahead -= p.match_length;
                                if (p.match_length <= p.max_lazy_match && p.lookahead >= B) {
                                    for(p.match_length--; p.strstart++, p.ins_h = (p.ins_h << p.hash_shift ^ p.window[p.strstart + B - 1]) & p.hash_mask, W = p.prev[p.strstart & p.w_mask] = p.head[p.ins_h], p.head[p.ins_h] = p.strstart, --p.match_length != 0;);
                                    p.strstart++;
                                } else {
                                    p.strstart += p.match_length;
                                    p.match_length = 0;
                                    p.ins_h = p.window[p.strstart];
                                    p.ins_h = (p.ins_h << p.hash_shift ^ p.window[p.strstart + 1]) & p.hash_mask;
                                }
                            } else {
                                N = i._tr_tally(p, 0, p.window[p.strstart]);
                                p.lookahead--;
                                p.strstart++;
                            }
                            if (N && (T(p, false), p.strm.avail_out === 0)) {
                                return u;
                            }
                        }
                        p.insert = p.strstart < B - 1 ? p.strstart : B - 1;
                        if (Z === d) {
                            T(p, true);
                            if (p.strm.avail_out === 0) {
                                return C;
                            }
                            return E;
                        }
                        if (p.last_lit && (T(p, false), p.strm.avail_out === 0)) {
                            return u;
                        }
                        return w;
                    }
                    function ae(p, Z) {
                        let W;
                        let N;
                        let S;
                        while(true){
                            if (p.lookahead < V) {
                                le(p);
                                if (p.lookahead < V && Z === c) {
                                    return u;
                                }
                                if (p.lookahead === 0) {
                                    break;
                                }
                            }
                            W = 0;
                            if (p.lookahead >= B) {
                                p.ins_h = (p.ins_h << p.hash_shift ^ p.window[p.strstart + B - 1]) & p.hash_mask;
                                W = p.prev[p.strstart & p.w_mask] = p.head[p.ins_h];
                                p.head[p.ins_h] = p.strstart;
                            }
                            p.prev_length = p.match_length;
                            p.prev_match = p.match_start;
                            p.match_length = B - 1;
                            if (W !== 0 && p.prev_length < p.max_lazy_match && p.strstart - W <= p.w_size - V) {
                                p.match_length = X(p, W);
                                if (p.match_length <= 5 && (p.strategy === 1 || p.match_length === B && p.strstart - p.match_start > 4096)) {
                                    p.match_length = B - 1;
                                }
                            }
                            if (p.prev_length >= B && p.match_length <= p.prev_length) {
                                S = p.strstart + p.lookahead - B;
                                N = i._tr_tally(p, p.strstart - 1 - p.prev_match, p.prev_length - B);
                                p.lookahead -= p.prev_length - 1;
                                for(p.prev_length -= 2; ++p.strstart <= S && (p.ins_h = (p.ins_h << p.hash_shift ^ p.window[p.strstart + B - 1]) & p.hash_mask, W = p.prev[p.strstart & p.w_mask] = p.head[p.ins_h], p.head[p.ins_h] = p.strstart), --p.prev_length != 0;);
                                p.match_available = 0;
                                p.match_length = B - 1;
                                p.strstart++;
                                if (N && (T(p, false), p.strm.avail_out === 0)) {
                                    return u;
                                }
                            } else if (p.match_available) {
                                if (N = i._tr_tally(p, 0, p.window[p.strstart - 1])) {
                                    T(p, false);
                                }
                                p.strstart++;
                                p.lookahead--;
                                if (p.strm.avail_out === 0) {
                                    return u;
                                }
                            } else {
                                p.match_available = 1;
                                p.strstart++;
                                p.lookahead--;
                            }
                        }
                        if (p.match_available) {
                            N = i._tr_tally(p, 0, p.window[p.strstart - 1]);
                            p.match_available = 0;
                        }
                        p.insert = p.strstart < B - 1 ? p.strstart : B - 1;
                        if (Z === d) {
                            T(p, true);
                            if (p.strm.avail_out === 0) {
                                return C;
                            }
                            return E;
                        }
                        if (p.last_lit && (T(p, false), p.strm.avail_out === 0)) {
                            return u;
                        }
                        return w;
                    }
                    function ie(p, Z, W, N, S) {
                        this.good_length = p;
                        this.max_lazy = Z;
                        this.nice_length = W;
                        this.max_chain = N;
                        this.func = S;
                    }
                    function he() {
                        this.strm = null;
                        this.status = 0;
                        this.pending_buf = null;
                        this.pending_buf_size = 0;
                        this.pending_out = 0;
                        this.pending = 0;
                        this.wrap = 0;
                        this.gzhead = null;
                        this.gzindex = 0;
                        this.method = k;
                        this.last_flush = -1;
                        this.w_size = 0;
                        this.w_bits = 0;
                        this.w_mask = 0;
                        this.window = null;
                        this.window_size = 0;
                        this.prev = null;
                        this.head = null;
                        this.ins_h = 0;
                        this.hash_size = 0;
                        this.hash_bits = 0;
                        this.hash_mask = 0;
                        this.hash_shift = 0;
                        this.block_start = 0;
                        this.match_length = 0;
                        this.prev_match = 0;
                        this.match_available = 0;
                        this.strstart = 0;
                        this.match_start = 0;
                        this.lookahead = 0;
                        this.prev_length = 0;
                        this.max_chain_length = 0;
                        this.max_lazy_match = 0;
                        this.level = 0;
                        this.strategy = 0;
                        this.good_match = 0;
                        this.nice_match = 0;
                        this.dyn_ltree = new s.Buf16(2 * R);
                        this.dyn_dtree = new s.Buf16(2 * (2 * I + 1));
                        this.bl_tree = new s.Buf16(2 * (2 * M + 1));
                        U(this.dyn_ltree);
                        U(this.dyn_dtree);
                        U(this.bl_tree);
                        this.l_desc = null;
                        this.d_desc = null;
                        this.bl_desc = null;
                        this.bl_count = new s.Buf16(L + 1);
                        this.heap = new s.Buf16(2 * A + 1);
                        U(this.heap);
                        this.heap_len = 0;
                        this.heap_max = 0;
                        this.depth = new s.Buf16(2 * A + 1);
                        U(this.depth);
                        this.l_buf = 0;
                        this.lit_bufsize = 0;
                        this.last_lit = 0;
                        this.d_buf = 0;
                        this.opt_len = 0;
                        this.static_len = 0;
                        this.matches = 0;
                        this.insert = 0;
                        this.bi_buf = 0;
                        this.bi_valid = 0;
                    }
                    function ue(p) {
                        let Z;
                        if (p && p.state) {
                            p.total_in = p.total_out = 0;
                            p.data_type = y;
                            Z = p.state;
                            Z.pending = 0;
                            Z.pending_out = 0;
                            if (Z.wrap < 0) {
                                Z.wrap = -Z.wrap;
                            }
                            Z.status = Z.wrap ? j : D;
                            p.adler = Z.wrap === 2 ? 0 : 1;
                            Z.last_flush = c;
                            i._tr_init(Z);
                            return a;
                        }
                        return H(p, b);
                    }
                    function Ee(p) {
                        const Z = ue(p);
                        if (Z === a) {
                            ((W)=>{
                                W.window_size = 2 * W.w_size;
                                U(W.head);
                                W.max_lazy_match = o[W.level].max_lazy;
                                W.good_match = o[W.level].good_length;
                                W.nice_match = o[W.level].nice_length;
                                W.max_chain_length = o[W.level].max_chain;
                                W.strstart = 0;
                                W.block_start = 0;
                                W.lookahead = 0;
                                W.insert = 0;
                                W.match_length = W.prev_length = B - 1;
                                W.match_available = 0;
                                W.ins_h = 0;
                            })(p.state);
                        }
                        return Z;
                    }
                    function Se(p, Z, W, N, S, z) {
                        if (!p) {
                            return b;
                        }
                        let q = 1;
                        if (Z === f) {
                            Z = 6;
                        }
                        if (N < 0) {
                            q = 0;
                            N = -N;
                        } else if (N > 15) {
                            q = 2;
                            N -= 16;
                        }
                        if (S < 1 || _ < S || W !== k || N < 8 || N > 15 || Z < 0 || Z > 9 || z < 0 || v < z) {
                            return H(p, b);
                        }
                        if (N === 8) {
                            N = 9;
                        }
                        const K = new he;
                        (p.state = K).strm = p;
                        K.wrap = q;
                        K.gzhead = null;
                        K.w_bits = N;
                        K.w_size = 1 << K.w_bits;
                        K.w_mask = K.w_size - 1;
                        K.hash_bits = S + 7;
                        K.hash_size = 1 << K.hash_bits;
                        K.hash_mask = K.hash_size - 1;
                        K.hash_shift = ~~((K.hash_bits + B - 1) / B);
                        K.window = new s.Buf8(2 * K.w_size);
                        K.head = new s.Buf16(K.hash_size);
                        K.prev = new s.Buf16(K.w_size);
                        K.lit_bufsize = 1 << S + 6;
                        K.pending_buf_size = 4 * K.lit_bufsize;
                        K.pending_buf = new s.Buf8(K.pending_buf_size);
                        K.d_buf = 1 * K.lit_bufsize;
                        K.l_buf = 3 * K.lit_bufsize;
                        K.level = Z;
                        K.strategy = z;
                        K.method = W;
                        return Ee(p);
                    }
                    o = [
                        new ie(0, 0, 0, 0, function(p, Z) {
                            let W = 65535;
                            for(W > p.pending_buf_size - 5 && (W = p.pending_buf_size - 5);;){
                                if (p.lookahead <= 1) {
                                    le(p);
                                    if (p.lookahead === 0 && Z === c) {
                                        return u;
                                    }
                                    if (p.lookahead === 0) {
                                        break;
                                    }
                                }
                                p.strstart += p.lookahead;
                                p.lookahead = 0;
                                const N = p.block_start + W;
                                if ((p.strstart === 0 || p.strstart >= N) && (p.lookahead = p.strstart - N, p.strstart = N, T(p, false), p.strm.avail_out === 0) || p.strstart - p.block_start >= p.w_size - V && (T(p, false), p.strm.avail_out === 0)) {
                                    return u;
                                }
                            }
                            p.insert = 0;
                            if (Z === d) {
                                T(p, true);
                                if (p.strm.avail_out === 0) {
                                    return C;
                                }
                                return E;
                            }
                            if (p.strstart > p.block_start) {
                                T(p, false);
                                p.strm.avail_out;
                            }
                            return u;
                        }),
                        new ie(4, 4, 8, 4, fe),
                        new ie(4, 5, 16, 8, fe),
                        new ie(4, 6, 32, 32, fe),
                        new ie(4, 4, 16, 16, ae),
                        new ie(8, 16, 32, 32, ae),
                        new ie(8, 16, 128, 128, ae),
                        new ie(8, 32, 128, 256, ae),
                        new ie(32, 128, 258, 1024, ae),
                        new ie(32, 258, 258, 4096, ae)
                    ];
                    l.deflateInit = function(p, Z) {
                        return Se(p, Z, k, 15, 8, 0);
                    };
                    l.deflateInit2 = Se;
                    l.deflateReset = Ee;
                    l.deflateResetKeep = ue;
                    l.deflateSetHeader = function(p, Z) {
                        if (p && p.state) {
                            if (p.state.wrap !== 2) {
                                return b;
                            }
                            p.state.gzhead = Z;
                            return a;
                        }
                        return b;
                    };
                    l.deflate = function(p, Z) {
                        let W;
                        let N;
                        let S;
                        let z;
                        if (!p || !p.state || Z > 5 || Z < 0) {
                            if (p) {
                                return H(p, b);
                            }
                            return b;
                        }
                        N = p.state;
                        if (!p.output || !p.input && p.avail_in !== 0 || N.status === 666 && Z !== d) {
                            return H(p, p.avail_out === 0 ? -5 : b);
                        }
                        N.strm = p;
                        W = N.last_flush;
                        N.last_flush = Z;
                        if (N.status === j) {
                            if (N.wrap === 2) {
                                p.adler = 0;
                                J(N, 31);
                                J(N, 139);
                                J(N, 8);
                                if (N.gzhead) {
                                    J(N, (N.gzhead.text ? 1 : 0) + (N.gzhead.hcrc ? 2 : 0) + (N.gzhead.extra ? 4 : 0) + (N.gzhead.name ? 8 : 0) + (N.gzhead.comment ? 16 : 0));
                                    J(N, 255 & N.gzhead.time);
                                    J(N, N.gzhead.time >> 8 & 255);
                                    J(N, N.gzhead.time >> 16 & 255);
                                    J(N, N.gzhead.time >> 24 & 255);
                                    J(N, N.level === 9 ? 2 : N.strategy >= 2 || N.level < 2 ? 4 : 0);
                                    J(N, 255 & N.gzhead.os);
                                    if (N.gzhead.extra && N.gzhead.extra.length) {
                                        J(N, 255 & N.gzhead.extra.length);
                                        J(N, N.gzhead.extra.length >> 8 & 255);
                                    }
                                    if (N.gzhead.hcrc) {
                                        p.adler = g(p.adler, N.pending_buf, N.pending, 0);
                                    }
                                    N.gzindex = 0;
                                    N.status = 69;
                                } else {
                                    J(N, 0);
                                    J(N, 0);
                                    J(N, 0);
                                    J(N, 0);
                                    J(N, 0);
                                    J(N, N.level === 9 ? 2 : N.strategy >= 2 || N.level < 2 ? 4 : 0);
                                    J(N, 3);
                                    N.status = D;
                                }
                            } else {
                                let q = k + (N.w_bits - 8 << 4) << 8;
                                q |= (N.strategy >= 2 || N.level < 2 ? 0 : N.level < 6 ? 1 : N.level === 6 ? 2 : 3) << 6;
                                if (N.strstart !== 0) {
                                    q |= 32;
                                }
                                q += 31 - q % 31;
                                N.status = D;
                                Q(N, q);
                                if (N.strstart !== 0) {
                                    Q(N, p.adler >>> 16);
                                    Q(N, 65535 & p.adler);
                                }
                                p.adler = 1;
                            }
                        }
                        if (N.status === 69) {
                            if (N.gzhead.extra) {
                                for(S = N.pending; N.gzindex < (65535 & N.gzhead.extra.length) && (N.pending !== N.pending_buf_size || (N.gzhead.hcrc && N.pending > S && (p.adler = g(p.adler, N.pending_buf, N.pending - S, S)), F(p), S = N.pending, N.pending !== N.pending_buf_size));){
                                    J(N, 255 & N.gzhead.extra[N.gzindex]);
                                    N.gzindex++;
                                }
                                if (N.gzhead.hcrc && N.pending > S) {
                                    p.adler = g(p.adler, N.pending_buf, N.pending - S, S);
                                }
                                if (N.gzindex === N.gzhead.extra.length) {
                                    N.gzindex = 0;
                                    N.status = 73;
                                }
                            } else {
                                N.status = 73;
                            }
                        }
                        if (N.status === 73) {
                            if (N.gzhead.name) {
                                S = N.pending;
                                do {
                                    if (N.pending === N.pending_buf_size && (N.gzhead.hcrc && N.pending > S && (p.adler = g(p.adler, N.pending_buf, N.pending - S, S)), F(p), S = N.pending, N.pending === N.pending_buf_size)) {
                                        z = 1;
                                        break;
                                    }
                                    z = N.gzindex < N.gzhead.name.length ? 255 & N.gzhead.name.charCodeAt(N.gzindex++) : 0;
                                    J(N, z);
                                }while (z !== 0)
                                if (N.gzhead.hcrc && N.pending > S) {
                                    p.adler = g(p.adler, N.pending_buf, N.pending - S, S);
                                }
                                if (z === 0) {
                                    N.gzindex = 0;
                                    N.status = 91;
                                }
                            } else {
                                N.status = 91;
                            }
                        }
                        if (N.status === 91) {
                            if (N.gzhead.comment) {
                                S = N.pending;
                                do {
                                    if (N.pending === N.pending_buf_size && (N.gzhead.hcrc && N.pending > S && (p.adler = g(p.adler, N.pending_buf, N.pending - S, S)), F(p), S = N.pending, N.pending === N.pending_buf_size)) {
                                        z = 1;
                                        break;
                                    }
                                    z = N.gzindex < N.gzhead.comment.length ? 255 & N.gzhead.comment.charCodeAt(N.gzindex++) : 0;
                                    J(N, z);
                                }while (z !== 0)
                                if (N.gzhead.hcrc && N.pending > S) {
                                    p.adler = g(p.adler, N.pending_buf, N.pending - S, S);
                                }
                                if (z === 0) {
                                    N.status = 103;
                                }
                            } else {
                                N.status = 103;
                            }
                        }
                        if (N.status === 103) {
                            if (N.gzhead.hcrc) {
                                if (N.pending + 2 > N.pending_buf_size) {
                                    F(p);
                                }
                                if (N.pending + 2 <= N.pending_buf_size) {
                                    J(N, 255 & p.adler);
                                    J(N, p.adler >> 8 & 255);
                                    p.adler = 0;
                                    N.status = D;
                                }
                            } else {
                                N.status = D;
                            }
                        }
                        if (N.pending !== 0) {
                            F(p);
                            if (p.avail_out === 0) {
                                N.last_flush = -1;
                                return a;
                            }
                        } else if (p.avail_in === 0 && P(Z) <= P(W) && Z !== d) {
                            return H(p, -5);
                        }
                        if (N.status === 666 && p.avail_in !== 0) {
                            return H(p, -5);
                        }
                        if (p.avail_in !== 0 || N.lookahead !== 0 || Z !== c && N.status !== 666) {
                            const K = N.strategy === 2 ? (($, Y)=>{
                                let te;
                                while(true){
                                    if ($.lookahead === 0 && (le($), $.lookahead === 0)) {
                                        if (Y === c) {
                                            return u;
                                        }
                                        break;
                                    }
                                    $.match_length = 0;
                                    te = i._tr_tally($, 0, $.window[$.strstart]);
                                    $.lookahead--;
                                    $.strstart++;
                                    if (te && (T($, false), $.strm.avail_out === 0)) {
                                        return u;
                                    }
                                }
                                $.insert = 0;
                                if (Y === d) {
                                    T($, true);
                                    if ($.strm.avail_out === 0) {
                                        return C;
                                    }
                                    return E;
                                }
                                if ($.last_lit && (T($, false), $.strm.avail_out === 0)) {
                                    return u;
                                }
                                return w;
                            })(N, Z) : N.strategy === 3 ? (($, Y)=>{
                                let te;
                                let ee;
                                let re;
                                let me;
                                const $_window = $.window;
                                while(true){
                                    if ($.lookahead <= O) {
                                        le($);
                                        if ($.lookahead <= O && Y === c) {
                                            return u;
                                        }
                                        if ($.lookahead === 0) {
                                            break;
                                        }
                                    }
                                    $.match_length = 0;
                                    if ($.lookahead >= B && $.strstart > 0 && (ee = $_window[re = $.strstart - 1]) === $_window[++re] && ee === $_window[++re] && ee === $_window[++re]) {
                                        me = $.strstart + O;
                                        do ;
                                        while (ee === $_window[++re] && ee === $_window[++re] && ee === $_window[++re] && ee === $_window[++re] && ee === $_window[++re] && ee === $_window[++re] && ee === $_window[++re] && ee === $_window[++re] && re < me)
                                        $.match_length = O - (me - re);
                                        if ($.match_length > $.lookahead) {
                                            $.match_length = $.lookahead;
                                        }
                                    }
                                    if ($.match_length >= B) {
                                        te = i._tr_tally($, 1, $.match_length - B);
                                        $.lookahead -= $.match_length;
                                        $.strstart += $.match_length;
                                        $.match_length = 0;
                                    } else {
                                        te = i._tr_tally($, 0, $.window[$.strstart]);
                                        $.lookahead--;
                                        $.strstart++;
                                    }
                                    if (te && (T($, false), $.strm.avail_out === 0)) {
                                        return u;
                                    }
                                }
                                $.insert = 0;
                                if (Y === d) {
                                    T($, true);
                                    if ($.strm.avail_out === 0) {
                                        return C;
                                    }
                                    return E;
                                }
                                if ($.last_lit && (T($, false), $.strm.avail_out === 0)) {
                                    return u;
                                }
                                return w;
                            })(N, Z) : o[N.level].func(N, Z);
                            if (!(K !== C && K !== E)) {
                                N.status = 666;
                            }
                            if (K === u || K === C) {
                                if (p.avail_out === 0) {
                                    N.last_flush = -1;
                                }
                                return a;
                            }
                            if (K === w && (Z === 1 ? i._tr_align(N) : Z !== 5 && (i._tr_stored_block(N, 0, 0, false), Z === 3 && (U(N.head), N.lookahead === 0 && (N.strstart = 0, N.block_start = 0, N.insert = 0))), F(p), p.avail_out === 0)) {
                                N.last_flush = -1;
                                return a;
                            }
                        }
                        if (Z !== d) {
                            return a;
                        }
                        if (N.wrap <= 0) {
                            return 1;
                        }
                        if (N.wrap === 2) {
                            J(N, 255 & p.adler);
                            J(N, p.adler >> 8 & 255);
                            J(N, p.adler >> 16 & 255);
                            J(N, p.adler >> 24 & 255);
                            J(N, 255 & p.total_in);
                            J(N, p.total_in >> 8 & 255);
                            J(N, p.total_in >> 16 & 255);
                            J(N, p.total_in >> 24 & 255);
                        } else {
                            Q(N, p.adler >>> 16);
                            Q(N, 65535 & p.adler);
                        }
                        F(p);
                        if (N.wrap > 0) {
                            N.wrap = -N.wrap;
                        }
                        if (N.pending !== 0) {
                            return a;
                        }
                        return 1;
                    };
                    l.deflateEnd = function(p) {
                        let Z;
                        if (p && p.state) {
                            if ((Z = p.state.status) !== j && Z !== 69 && Z !== 73 && Z !== 91 && Z !== 103 && Z !== D && Z !== 666) {
                                return H(p, b);
                            }
                            p.state = null;
                            if (Z === D) {
                                return H(p, -3);
                            }
                            return a;
                        }
                        return b;
                    };
                    l.deflateSetDictionary = function(p, Z) {
                        let W;
                        let N;
                        let S;
                        let z;
                        let q;
                        let K;
                        let $;
                        let Y;
                        let Z_length = Z.length;
                        if (!p || !p.state || (z = (W = p.state).wrap) === 2 || z === 1 && W.status !== j || W.lookahead) {
                            return b;
                        }
                        if (z === 1) {
                            p.adler = m(p.adler, Z, Z_length, 0);
                        }
                        W.wrap = 0;
                        if (Z_length >= W.w_size) {
                            if (z === 0) {
                                U(W.head);
                                W.strstart = 0;
                                W.block_start = 0;
                                W.insert = 0;
                            }
                            Y = new s.Buf8(W.w_size);
                            s.arraySet(Y, Z, Z_length - W.w_size, W.w_size, 0);
                            Z = Y;
                            Z_length = W.w_size;
                        }
                        q = p.avail_in;
                        K = p.next_in;
                        $ = p.input;
                        p.avail_in = Z_length;
                        p.next_in = 0;
                        p.input = Z;
                        le(W);
                        while(W.lookahead >= B){
                            N = W.strstart;
                            for(S = W.lookahead - (B - 1); W.ins_h = (W.ins_h << W.hash_shift ^ W.window[N + B - 1]) & W.hash_mask, W.prev[N & W.w_mask] = W.head[W.ins_h], W.head[W.ins_h] = N, N++, --S;);
                            W.strstart = N;
                            W.lookahead = B - 1;
                            le(W);
                        }
                        W.strstart += W.lookahead;
                        W.block_start = W.strstart;
                        W.insert = W.lookahead;
                        W.lookahead = 0;
                        W.match_length = W.prev_length = B - 1;
                        W.match_available = 0;
                        p.next_in = K;
                        p.input = $;
                        p.avail_in = q;
                        W.wrap = z;
                        return a;
                    };
                    l.deflateInfo = "pako deflate (from Nodeca project)";
                },
                {
                    "../utils/common": 41,
                    "./adler32": 43,
                    "./crc32": 45,
                    "./messages": 51,
                    "./trees": 52
                }
            ],
            47: [
                function(t, h, l) {
                    h.exports = function() {
                        this.text = 0;
                        this.time = 0;
                        this.xflags = 0;
                        this.os = 0;
                        this.extra = null;
                        this.extra_len = 0;
                        this.name = "";
                        this.comment = "";
                        this.hcrc = 0;
                        this.done = false;
                    };
                },
                {}
            ],
            48: [
                function(t, h, l) {
                    h.exports = function(o, s) {
                        let i;
                        let m;
                        let g;
                        let x;
                        let c;
                        let d;
                        let a;
                        let b;
                        let f;
                        let v;
                        let y;
                        let k;
                        let _;
                        let A;
                        let I;
                        let M;
                        let R;
                        let L;
                        let B;
                        let O;
                        let V;
                        let j;
                        let D;
                        let u;
                        let w;
                        i = o.state;
                        m = o.next_in;
                        u = o.input;
                        g = m + (o.avail_in - 5);
                        x = o.next_out;
                        w = o.output;
                        c = x - (s - o.avail_out);
                        d = x + (o.avail_out - 257);
                        a = i.dmax;
                        b = i.wsize;
                        f = i.whave;
                        v = i.wnext;
                        y = i.window;
                        k = i.hold;
                        _ = i.bits;
                        A = i.lencode;
                        I = i.distcode;
                        M = (1 << i.lenbits) - 1;
                        R = (1 << i.distbits) - 1;
                        e: do {
                            if (_ < 15) {
                                k += u[m++] << _;
                                _ += 8;
                                k += u[m++] << _;
                                _ += 8;
                            }
                            L = A[k & M];
                            t: while(true){
                                k >>>= B = L >>> 24;
                                _ -= B;
                                if ((B = L >>> 16 & 255) === 0) {
                                    w[x++] = 65535 & L;
                                } else {
                                    if (!(16 & B)) {
                                        if (!(64 & B)) {
                                            L = A[(65535 & L) + (k & (1 << B) - 1)];
                                            continue t;
                                        }
                                        if (32 & B) {
                                            i.mode = 12;
                                            break e;
                                        }
                                        o.msg = "invalid literal/length code";
                                        i.mode = 30;
                                        break e;
                                    }
                                    O = 65535 & L;
                                    if (B &= 15) {
                                        if (_ < B) {
                                            k += u[m++] << _;
                                            _ += 8;
                                        }
                                        O += k & (1 << B) - 1;
                                        k >>>= B;
                                        _ -= B;
                                    }
                                    if (_ < 15) {
                                        k += u[m++] << _;
                                        _ += 8;
                                        k += u[m++] << _;
                                        _ += 8;
                                    }
                                    L = I[k & R];
                                    n: while(true){
                                        k >>>= B = L >>> 24;
                                        _ -= B;
                                        if (!(16 & (B = L >>> 16 & 255))) {
                                            if (!(64 & B)) {
                                                L = I[(65535 & L) + (k & (1 << B) - 1)];
                                                continue n;
                                            }
                                            o.msg = "invalid distance code";
                                            i.mode = 30;
                                            break e;
                                        }
                                        V = 65535 & L;
                                        if (_ < (B &= 15)) {
                                            k += u[m++] << _;
                                            if ((_ += 8) < B) {
                                                k += u[m++] << _;
                                                _ += 8;
                                            }
                                        }
                                        if (a < (V += k & (1 << B) - 1)) {
                                            o.msg = "invalid distance too far back";
                                            i.mode = 30;
                                            break e;
                                        }
                                        k >>>= B;
                                        _ -= B;
                                        if ((B = x - c) < V) {
                                            if (f < (B = V - B) && i.sane) {
                                                o.msg = "invalid distance too far back";
                                                i.mode = 30;
                                                break e;
                                            }
                                            D = y;
                                            if ((j = 0) === v) {
                                                j += b - B;
                                                if (B < O) {
                                                    for(O -= B; w[x++] = y[j++], --B;);
                                                    j = x - V;
                                                    D = w;
                                                }
                                            } else if (v < B) {
                                                j += b + v - B;
                                                if ((B -= v) < O) {
                                                    for(O -= B; w[x++] = y[j++], --B;);
                                                    j = 0;
                                                    if (v < O) {
                                                        for(O -= B = v; w[x++] = y[j++], --B;);
                                                        j = x - V;
                                                        D = w;
                                                    }
                                                }
                                            } else {
                                                j += v - B;
                                                if (B < O) {
                                                    for(O -= B; w[x++] = y[j++], --B;);
                                                    j = x - V;
                                                    D = w;
                                                }
                                            }
                                            while(O > 2){
                                                w[x++] = D[j++];
                                                w[x++] = D[j++];
                                                w[x++] = D[j++];
                                                O -= 3;
                                            }
                                            if (O) {
                                                w[x++] = D[j++];
                                                if (O > 1) {
                                                    w[x++] = D[j++];
                                                }
                                            }
                                        } else {
                                            for(j = x - V; w[x++] = w[j++], w[x++] = w[j++], w[x++] = w[j++], (O -= 3) > 2;);
                                            if (O) {
                                                w[x++] = w[j++];
                                                if (O > 1) {
                                                    w[x++] = w[j++];
                                                }
                                            }
                                        }
                                        break;
                                    }
                                }
                                break;
                            }
                        }while (m < g && x < d)
                        m -= O = _ >> 3;
                        k &= (1 << (_ -= O << 3)) - 1;
                        o.next_in = m;
                        o.next_out = x;
                        o.avail_in = m < g ? g - m + 5 : 5 - (m - g);
                        o.avail_out = x < d ? d - x + 257 : 257 - (x - d);
                        i.hold = k;
                        i.bits = _;
                    };
                },
                {}
            ],
            49: [
                function(t, h, l) {
                    const o = t("../utils/common");
                    const s = t("./adler32");
                    const i = t("./crc32");
                    const m = t("./inffast");
                    const g = t("./inftrees");
                    const x = 1;
                    const c = 2;
                    const d = 0;
                    const a = -2;
                    const b = 1;
                    const f = 852;
                    const v = 592;
                    function y(j) {
                        return (j >>> 24 & 255) + (j >>> 8 & 65280) + ((65280 & j) << 8) + ((255 & j) << 24);
                    }
                    function k() {
                        this.mode = 0;
                        this.last = false;
                        this.wrap = 0;
                        this.havedict = false;
                        this.flags = 0;
                        this.dmax = 0;
                        this.check = 0;
                        this.total = 0;
                        this.head = null;
                        this.wbits = 0;
                        this.wsize = 0;
                        this.whave = 0;
                        this.wnext = 0;
                        this.window = null;
                        this.hold = 0;
                        this.bits = 0;
                        this.length = 0;
                        this.offset = 0;
                        this.extra = 0;
                        this.lencode = null;
                        this.distcode = null;
                        this.lenbits = 0;
                        this.distbits = 0;
                        this.ncode = 0;
                        this.nlen = 0;
                        this.ndist = 0;
                        this.have = 0;
                        this.next = null;
                        this.lens = new o.Buf16(320);
                        this.work = new o.Buf16(288);
                        this.lendyn = null;
                        this.distdyn = null;
                        this.sane = 0;
                        this.back = 0;
                        this.was = 0;
                    }
                    function _(j) {
                        let D;
                        if (j && j.state) {
                            D = j.state;
                            j.total_in = j.total_out = D.total = 0;
                            j.msg = "";
                            if (D.wrap) {
                                j.adler = 1 & D.wrap;
                            }
                            D.mode = b;
                            D.last = 0;
                            D.havedict = 0;
                            D.dmax = 32768;
                            D.head = null;
                            D.hold = 0;
                            D.bits = 0;
                            D.lencode = D.lendyn = new o.Buf32(f);
                            D.distcode = D.distdyn = new o.Buf32(v);
                            D.sane = 1;
                            D.back = -1;
                            return d;
                        }
                        return a;
                    }
                    function A(j) {
                        let D;
                        if (j && j.state) {
                            D = j.state;
                            D.wsize = 0;
                            D.whave = 0;
                            D.wnext = 0;
                            return _(j);
                        }
                        return a;
                    }
                    function I(j, D) {
                        let u;
                        let w;
                        if (j && j.state) {
                            w = j.state;
                            if (D < 0) {
                                u = 0;
                                D = -D;
                            } else {
                                u = 1 + (D >> 4);
                                if (D < 48) {
                                    D &= 15;
                                }
                            }
                            if (D && (D < 8 || D > 15)) {
                                return a;
                            }
                            if (w.window !== null && w.wbits !== D) {
                                w.window = null;
                            }
                            w.wrap = u;
                            w.wbits = D;
                            return A(j);
                        }
                        return a;
                    }
                    function M(j, D) {
                        let u;
                        let w;
                        if (j) {
                            w = new k;
                            (j.state = w).window = null;
                            if ((u = I(j, D)) !== d) {
                                j.state = null;
                            }
                            return u;
                        }
                        return a;
                    }
                    let R;
                    let L;
                    let B = true;
                    function O(j) {
                        if (B) {
                            let D;
                            R = new o.Buf32(512);
                            L = new o.Buf32(32);
                            for(D = 0; D < 144;){
                                j.lens[D++] = 8;
                            }
                            while(D < 256){
                                j.lens[D++] = 9;
                            }
                            while(D < 280){
                                j.lens[D++] = 7;
                            }
                            while(D < 288){
                                j.lens[D++] = 8;
                            }
                            g(x, j.lens, 0, 288, R, 0, j.work, {
                                bits: 9
                            });
                            for(D = 0; D < 32;){
                                j.lens[D++] = 5;
                            }
                            g(c, j.lens, 0, 32, L, 0, j.work, {
                                bits: 5
                            });
                            B = false;
                        }
                        j.lencode = R;
                        j.lenbits = 9;
                        j.distcode = L;
                        j.distbits = 5;
                    }
                    function V(j, D, u, w) {
                        let C;
                        const j_state = j.state;
                        if (j_state.window === null) {
                            j_state.wsize = 1 << j_state.wbits;
                            j_state.wnext = 0;
                            j_state.whave = 0;
                            j_state.window = new o.Buf8(j_state.wsize);
                        }
                        if (w >= j_state.wsize) {
                            o.arraySet(j_state.window, D, u - j_state.wsize, j_state.wsize, 0);
                            j_state.wnext = 0;
                            j_state.whave = j_state.wsize;
                        } else {
                            if (w < (C = j_state.wsize - j_state.wnext)) {
                                C = w;
                            }
                            o.arraySet(j_state.window, D, u - w, C, j_state.wnext);
                            if (w -= C) {
                                o.arraySet(j_state.window, D, u - w, w, 0);
                                j_state.wnext = w;
                                j_state.whave = j_state.wsize;
                            } else {
                                j_state.wnext += C;
                                if (j_state.wnext === j_state.wsize) {
                                    j_state.wnext = 0;
                                }
                                if (j_state.whave < j_state.wsize) {
                                    j_state.whave += C;
                                }
                            }
                        }
                        return 0;
                    }
                    l.inflateReset = A;
                    l.inflateReset2 = I;
                    l.inflateResetKeep = _;
                    l.inflateInit = function(j) {
                        return M(j, 15);
                    };
                    l.inflateInit2 = M;
                    l.inflate = function(j, D) {
                        let u;
                        let w;
                        let C;
                        let E;
                        let H;
                        let P;
                        let U;
                        let F;
                        let T;
                        let J;
                        let Q;
                        let X;
                        let le;
                        let fe;
                        let ae;
                        let ie;
                        let he;
                        let ue;
                        let Ee;
                        let Se;
                        let p;
                        let Z;
                        let W;
                        let N;
                        let S = 0;
                        const z = new o.Buf8(4);
                        const q = [
                            16,
                            17,
                            18,
                            0,
                            8,
                            7,
                            9,
                            6,
                            10,
                            5,
                            11,
                            4,
                            12,
                            3,
                            13,
                            2,
                            14,
                            1,
                            15
                        ];
                        if (!j || !j.state || !j.output || !j.input && j.avail_in !== 0) {
                            return a;
                        }
                        if ((u = j.state).mode === 12) {
                            u.mode = 13;
                        }
                        H = j.next_out;
                        C = j.output;
                        U = j.avail_out;
                        E = j.next_in;
                        w = j.input;
                        P = j.avail_in;
                        F = u.hold;
                        T = u.bits;
                        J = P;
                        Q = U;
                        Z = d;
                        e: while(true){
                            switch(u.mode){
                                case b:
                                    if (u.wrap === 0) {
                                        u.mode = 13;
                                        break;
                                    }
                                    while(T < 16){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    if (2 & u.wrap && F === 35615) {
                                        z[u.check = 0] = 255 & F;
                                        z[1] = F >>> 8 & 255;
                                        u.check = i(u.check, z, 2, 0);
                                        F = 0;
                                        T = 0;
                                        u.mode = 2;
                                        break;
                                    }
                                    u.flags = 0;
                                    if (u.head) {
                                        u.head.done = false;
                                    }
                                    if (!(1 & u.wrap) || (((255 & F) << 8) + (F >> 8)) % 31) {
                                        j.msg = "incorrect header check";
                                        u.mode = 30;
                                        break;
                                    }
                                    if ((15 & F) != 8) {
                                        j.msg = "unknown compression method";
                                        u.mode = 30;
                                        break;
                                    }
                                    T -= 4;
                                    p = 8 + (15 & (F >>>= 4));
                                    if (u.wbits === 0) {
                                        u.wbits = p;
                                    } else if (p > u.wbits) {
                                        j.msg = "invalid window size";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.dmax = 1 << p;
                                    j.adler = u.check = 1;
                                    u.mode = 512 & F ? 10 : 12;
                                    F = 0;
                                    T = 0;
                                    break;
                                case 2:
                                    while(T < 16){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    u.flags = F;
                                    if ((255 & u.flags) != 8) {
                                        j.msg = "unknown compression method";
                                        u.mode = 30;
                                        break;
                                    }
                                    if (57344 & u.flags) {
                                        j.msg = "unknown header flags set";
                                        u.mode = 30;
                                        break;
                                    }
                                    if (u.head) {
                                        u.head.text = F >> 8 & 1;
                                    }
                                    if (512 & u.flags) {
                                        z[0] = 255 & F;
                                        z[1] = F >>> 8 & 255;
                                        u.check = i(u.check, z, 2, 0);
                                    }
                                    F = 0;
                                    T = 0;
                                    u.mode = 3;
                                case 3:
                                    while(T < 32){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    if (u.head) {
                                        u.head.time = F;
                                    }
                                    if (512 & u.flags) {
                                        z[0] = 255 & F;
                                        z[1] = F >>> 8 & 255;
                                        z[2] = F >>> 16 & 255;
                                        z[3] = F >>> 24 & 255;
                                        u.check = i(u.check, z, 4, 0);
                                    }
                                    F = 0;
                                    T = 0;
                                    u.mode = 4;
                                case 4:
                                    while(T < 16){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    if (u.head) {
                                        u.head.xflags = 255 & F;
                                        u.head.os = F >> 8;
                                    }
                                    if (512 & u.flags) {
                                        z[0] = 255 & F;
                                        z[1] = F >>> 8 & 255;
                                        u.check = i(u.check, z, 2, 0);
                                    }
                                    F = 0;
                                    T = 0;
                                    u.mode = 5;
                                case 5:
                                    if (1024 & u.flags) {
                                        while(T < 16){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        u.length = F;
                                        if (u.head) {
                                            u.head.extra_len = F;
                                        }
                                        if (512 & u.flags) {
                                            z[0] = 255 & F;
                                            z[1] = F >>> 8 & 255;
                                            u.check = i(u.check, z, 2, 0);
                                        }
                                        F = 0;
                                        T = 0;
                                    } else {
                                        if (u.head) {
                                            u.head.extra = null;
                                        }
                                    }
                                    u.mode = 6;
                                case 6:
                                    if (1024 & u.flags && (P < (X = u.length) && (X = P), X && (u.head && (p = u.head.extra_len - u.length, u.head.extra || (u.head.extra = new Array(u.head.extra_len)), o.arraySet(u.head.extra, w, E, X, p)), 512 & u.flags && (u.check = i(u.check, w, X, E)), P -= X, E += X, u.length -= X), u.length)) {
                                        break e;
                                    }
                                    u.length = 0;
                                    u.mode = 7;
                                case 7:
                                    if (2048 & u.flags) {
                                        if (P === 0) {
                                            break e;
                                        }
                                        for(X = 0; p = w[E + X++], u.head && p && u.length < 65536 && (u.head.name += String.fromCharCode(p)), p && X < P;);
                                        if (512 & u.flags) {
                                            u.check = i(u.check, w, X, E);
                                        }
                                        P -= X;
                                        E += X;
                                        if (p) {
                                            break e;
                                        }
                                    } else {
                                        if (u.head) {
                                            u.head.name = null;
                                        }
                                    }
                                    u.length = 0;
                                    u.mode = 8;
                                case 8:
                                    if (4096 & u.flags) {
                                        if (P === 0) {
                                            break e;
                                        }
                                        for(X = 0; p = w[E + X++], u.head && p && u.length < 65536 && (u.head.comment += String.fromCharCode(p)), p && X < P;);
                                        if (512 & u.flags) {
                                            u.check = i(u.check, w, X, E);
                                        }
                                        P -= X;
                                        E += X;
                                        if (p) {
                                            break e;
                                        }
                                    } else {
                                        if (u.head) {
                                            u.head.comment = null;
                                        }
                                    }
                                    u.mode = 9;
                                case 9:
                                    if (512 & u.flags) {
                                        while(T < 16){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        if (F !== (65535 & u.check)) {
                                            j.msg = "header crc mismatch";
                                            u.mode = 30;
                                            break;
                                        }
                                        F = 0;
                                        T = 0;
                                    }
                                    if (u.head) {
                                        u.head.hcrc = u.flags >> 9 & 1;
                                        u.head.done = true;
                                    }
                                    j.adler = u.check = 0;
                                    u.mode = 12;
                                    break;
                                case 10:
                                    while(T < 32){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    j.adler = u.check = y(F);
                                    F = 0;
                                    T = 0;
                                    u.mode = 11;
                                case 11:
                                    if (u.havedict === 0) {
                                        j.next_out = H;
                                        j.avail_out = U;
                                        j.next_in = E;
                                        j.avail_in = P;
                                        u.hold = F;
                                        u.bits = T;
                                        return 2;
                                    }
                                    j.adler = u.check = 1;
                                    u.mode = 12;
                                case 12:
                                    if (D === 5 || D === 6) {
                                        break e;
                                    }
                                case 13:
                                    if (u.last) {
                                        F >>>= 7 & T;
                                        T -= 7 & T;
                                        u.mode = 27;
                                        break;
                                    }
                                    while(T < 3){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    u.last = 1 & F;
                                    T -= 1;
                                    switch(3 & (F >>>= 1)){
                                        case 0:
                                            u.mode = 14;
                                            break;
                                        case 1:
                                            O(u);
                                            u.mode = 20;
                                            if (D !== 6) {
                                                break;
                                            }
                                            F >>>= 2;
                                            T -= 2;
                                            break e;
                                        case 2:
                                            u.mode = 17;
                                            break;
                                        case 3:
                                            j.msg = "invalid block type";
                                            u.mode = 30;
                                    }
                                    F >>>= 2;
                                    T -= 2;
                                    break;
                                case 14:
                                    F >>>= 7 & T;
                                    for(T -= 7 & T; T < 32;){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    if ((65535 & F) != (F >>> 16 ^ 65535)) {
                                        j.msg = "invalid stored block lengths";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.length = 65535 & F;
                                    F = 0;
                                    T = 0;
                                    u.mode = 15;
                                    if (D === 6) {
                                        break e;
                                    }
                                case 15:
                                    u.mode = 16;
                                case 16:
                                    if (X = u.length) {
                                        if (P < X) {
                                            X = P;
                                        }
                                        if (U < X) {
                                            X = U;
                                        }
                                        if (X === 0) {
                                            break e;
                                        }
                                        o.arraySet(C, w, E, X, H);
                                        P -= X;
                                        E += X;
                                        U -= X;
                                        H += X;
                                        u.length -= X;
                                        break;
                                    }
                                    u.mode = 12;
                                    break;
                                case 17:
                                    while(T < 14){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    u.nlen = 257 + (31 & F);
                                    F >>>= 5;
                                    T -= 5;
                                    u.ndist = 1 + (31 & F);
                                    F >>>= 5;
                                    T -= 5;
                                    u.ncode = 4 + (15 & F);
                                    F >>>= 4;
                                    T -= 4;
                                    if (u.nlen > 286 || u.ndist > 30) {
                                        j.msg = "too many length or distance symbols";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.have = 0;
                                    u.mode = 18;
                                case 18:
                                    while(u.have < u.ncode){
                                        while(T < 3){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        u.lens[q[u.have++]] = 7 & F;
                                        F >>>= 3;
                                        T -= 3;
                                    }
                                    while(u.have < 19){
                                        u.lens[q[u.have++]] = 0;
                                    }
                                    u.lencode = u.lendyn;
                                    u.lenbits = 7;
                                    W = {
                                        bits: u.lenbits
                                    };
                                    Z = g(0, u.lens, 0, 19, u.lencode, 0, u.work, W);
                                    u.lenbits = W.bits;
                                    if (Z) {
                                        j.msg = "invalid code lengths set";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.have = 0;
                                    u.mode = 19;
                                case 19:
                                    while(u.have < u.nlen + u.ndist){
                                        while(ie = (S = u.lencode[F & (1 << u.lenbits) - 1]) >>> 16 & 255, he = 65535 & S, !((ae = S >>> 24) <= T)){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        if (he < 16) {
                                            F >>>= ae;
                                            T -= ae;
                                            u.lens[u.have++] = he;
                                        } else {
                                            if (he === 16) {
                                                for(N = ae + 2; T < N;){
                                                    if (P === 0) {
                                                        break e;
                                                    }
                                                    P--;
                                                    F += w[E++] << T;
                                                    T += 8;
                                                }
                                                F >>>= ae;
                                                T -= ae;
                                                if (u.have === 0) {
                                                    j.msg = "invalid bit length repeat";
                                                    u.mode = 30;
                                                    break;
                                                }
                                                p = u.lens[u.have - 1];
                                                X = 3 + (3 & F);
                                                F >>>= 2;
                                                T -= 2;
                                            } else if (he === 17) {
                                                for(N = ae + 3; T < N;){
                                                    if (P === 0) {
                                                        break e;
                                                    }
                                                    P--;
                                                    F += w[E++] << T;
                                                    T += 8;
                                                }
                                                T -= ae;
                                                p = 0;
                                                X = 3 + (7 & (F >>>= ae));
                                                F >>>= 3;
                                                T -= 3;
                                            } else {
                                                for(N = ae + 7; T < N;){
                                                    if (P === 0) {
                                                        break e;
                                                    }
                                                    P--;
                                                    F += w[E++] << T;
                                                    T += 8;
                                                }
                                                T -= ae;
                                                p = 0;
                                                X = 11 + (127 & (F >>>= ae));
                                                F >>>= 7;
                                                T -= 7;
                                            }
                                            if (u.have + X > u.nlen + u.ndist) {
                                                j.msg = "invalid bit length repeat";
                                                u.mode = 30;
                                                break;
                                            }
                                            while(X--){
                                                u.lens[u.have++] = p;
                                            }
                                        }
                                    }
                                    if (u.mode === 30) {
                                        break;
                                    }
                                    if (u.lens[256] === 0) {
                                        j.msg = "invalid code -- missing end-of-block";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.lenbits = 9;
                                    W = {
                                        bits: u.lenbits
                                    };
                                    Z = g(x, u.lens, 0, u.nlen, u.lencode, 0, u.work, W);
                                    u.lenbits = W.bits;
                                    if (Z) {
                                        j.msg = "invalid literal/lengths set";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.distbits = 6;
                                    u.distcode = u.distdyn;
                                    W = {
                                        bits: u.distbits
                                    };
                                    Z = g(c, u.lens, u.nlen, u.ndist, u.distcode, 0, u.work, W);
                                    u.distbits = W.bits;
                                    if (Z) {
                                        j.msg = "invalid distances set";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.mode = 20;
                                    if (D === 6) {
                                        break e;
                                    }
                                case 20:
                                    u.mode = 21;
                                case 21:
                                    if (P >= 6 && U >= 258) {
                                        j.next_out = H;
                                        j.avail_out = U;
                                        j.next_in = E;
                                        j.avail_in = P;
                                        u.hold = F;
                                        u.bits = T;
                                        m(j, Q);
                                        H = j.next_out;
                                        C = j.output;
                                        U = j.avail_out;
                                        E = j.next_in;
                                        w = j.input;
                                        P = j.avail_in;
                                        F = u.hold;
                                        T = u.bits;
                                        if (u.mode === 12) {
                                            u.back = -1;
                                        }
                                        break;
                                    }
                                    for(u.back = 0; ie = (S = u.lencode[F & (1 << u.lenbits) - 1]) >>> 16 & 255, he = 65535 & S, !((ae = S >>> 24) <= T);){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    if (ie && !(240 & ie)) {
                                        ue = ae;
                                        Ee = ie;
                                        for(Se = he; ie = (S = u.lencode[Se + ((F & (1 << ue + Ee) - 1) >> ue)]) >>> 16 & 255, he = 65535 & S, !(ue + (ae = S >>> 24) <= T);){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        F >>>= ue;
                                        T -= ue;
                                        u.back += ue;
                                    }
                                    F >>>= ae;
                                    T -= ae;
                                    u.back += ae;
                                    u.length = he;
                                    if (ie === 0) {
                                        u.mode = 26;
                                        break;
                                    }
                                    if (32 & ie) {
                                        u.back = -1;
                                        u.mode = 12;
                                        break;
                                    }
                                    if (64 & ie) {
                                        j.msg = "invalid literal/length code";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.extra = 15 & ie;
                                    u.mode = 22;
                                case 22:
                                    if (u.extra) {
                                        for(N = u.extra; T < N;){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        u.length += F & (1 << u.extra) - 1;
                                        F >>>= u.extra;
                                        T -= u.extra;
                                        u.back += u.extra;
                                    }
                                    u.was = u.length;
                                    u.mode = 23;
                                case 23:
                                    while(ie = (S = u.distcode[F & (1 << u.distbits) - 1]) >>> 16 & 255, he = 65535 & S, !((ae = S >>> 24) <= T)){
                                        if (P === 0) {
                                            break e;
                                        }
                                        P--;
                                        F += w[E++] << T;
                                        T += 8;
                                    }
                                    if (!(240 & ie)) {
                                        ue = ae;
                                        Ee = ie;
                                        for(Se = he; ie = (S = u.distcode[Se + ((F & (1 << ue + Ee) - 1) >> ue)]) >>> 16 & 255, he = 65535 & S, !(ue + (ae = S >>> 24) <= T);){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        F >>>= ue;
                                        T -= ue;
                                        u.back += ue;
                                    }
                                    F >>>= ae;
                                    T -= ae;
                                    u.back += ae;
                                    if (64 & ie) {
                                        j.msg = "invalid distance code";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.offset = he;
                                    u.extra = 15 & ie;
                                    u.mode = 24;
                                case 24:
                                    if (u.extra) {
                                        for(N = u.extra; T < N;){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        u.offset += F & (1 << u.extra) - 1;
                                        F >>>= u.extra;
                                        T -= u.extra;
                                        u.back += u.extra;
                                    }
                                    if (u.offset > u.dmax) {
                                        j.msg = "invalid distance too far back";
                                        u.mode = 30;
                                        break;
                                    }
                                    u.mode = 25;
                                case 25:
                                    if (U === 0) {
                                        break e;
                                    }
                                    X = Q - U;
                                    if (u.offset > X) {
                                        if ((X = u.offset - X) > u.whave && u.sane) {
                                            j.msg = "invalid distance too far back";
                                            u.mode = 30;
                                            break;
                                        }
                                        le = X > u.wnext ? (X -= u.wnext, u.wsize - X) : u.wnext - X;
                                        if (X > u.length) {
                                            X = u.length;
                                        }
                                        fe = u.window;
                                    } else {
                                        fe = C;
                                        le = H - u.offset;
                                        X = u.length;
                                    }
                                    if (U < X) {
                                        X = U;
                                    }
                                    U -= X;
                                    for(u.length -= X; C[H++] = fe[le++], --X;);
                                    if (u.length === 0) {
                                        u.mode = 21;
                                    }
                                    break;
                                case 26:
                                    if (U === 0) {
                                        break e;
                                    }
                                    C[H++] = u.length;
                                    U--;
                                    u.mode = 21;
                                    break;
                                case 27:
                                    if (u.wrap) {
                                        while(T < 32){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F |= w[E++] << T;
                                            T += 8;
                                        }
                                        Q -= U;
                                        j.total_out += Q;
                                        u.total += Q;
                                        if (Q) {
                                            j.adler = u.check = u.flags ? i(u.check, C, Q, H - Q) : s(u.check, C, Q, H - Q);
                                        }
                                        Q = U;
                                        if ((u.flags ? F : y(F)) !== u.check) {
                                            j.msg = "incorrect data check";
                                            u.mode = 30;
                                            break;
                                        }
                                        F = 0;
                                        T = 0;
                                    }
                                    u.mode = 28;
                                case 28:
                                    if (u.wrap && u.flags) {
                                        while(T < 32){
                                            if (P === 0) {
                                                break e;
                                            }
                                            P--;
                                            F += w[E++] << T;
                                            T += 8;
                                        }
                                        if (F !== (4294967295 & u.total)) {
                                            j.msg = "incorrect length check";
                                            u.mode = 30;
                                            break;
                                        }
                                        F = 0;
                                        T = 0;
                                    }
                                    u.mode = 29;
                                case 29:
                                    Z = 1;
                                    break e;
                                case 30:
                                    Z = -3;
                                    break e;
                                case 31:
                                    return -4;
                                case 32:
                                default:
                                    return a;
                            }
                        }
                        j.next_out = H;
                        j.avail_out = U;
                        j.next_in = E;
                        j.avail_in = P;
                        u.hold = F;
                        u.bits = T;
                        if ((u.wsize || Q !== j.avail_out && u.mode < 30 && (u.mode < 27 || D !== 4)) && V(j, j.output, j.next_out, Q - j.avail_out)) {
                            u.mode = 31;
                            return -4;
                        }
                        J -= j.avail_in;
                        Q -= j.avail_out;
                        j.total_in += J;
                        j.total_out += Q;
                        u.total += Q;
                        if (u.wrap && Q) {
                            j.adler = u.check = u.flags ? i(u.check, C, Q, j.next_out - Q) : s(u.check, C, Q, j.next_out - Q);
                        }
                        j.data_type = u.bits + (u.last ? 64 : 0) + (u.mode === 12 ? 128 : 0) + (u.mode === 20 || u.mode === 15 ? 256 : 0);
                        if ((J == 0 && Q === 0 || D === 4) && Z === d) {
                            Z = -5;
                        }
                        return Z;
                    };
                    l.inflateEnd = function(j) {
                        if (!j || !j.state) {
                            return a;
                        }
                        const j_state = j.state;
                        if (j_state.window) {
                            j_state.window = null;
                        }
                        j.state = null;
                        return d;
                    };
                    l.inflateGetHeader = function(j, D) {
                        let u;
                        if (j && j.state && 2 & (u = j.state).wrap) {
                            (u.head = D).done = false;
                            return d;
                        }
                        return a;
                    };
                    l.inflateSetDictionary = function(j, D) {
                        let u;
                        const D_length = D.length;
                        if (j && j.state) {
                            if ((u = j.state).wrap !== 0 && u.mode !== 11) {
                                return a;
                            }
                            if (u.mode === 11 && s(1, D, D_length, 0) !== u.check) {
                                return -3;
                            }
                            if (V(j, D, D_length, D_length)) {
                                u.mode = 31;
                                return -4;
                            }
                            u.havedict = 1;
                            return d;
                        }
                        return a;
                    };
                    l.inflateInfo = "pako inflate (from Nodeca project)";
                },
                {
                    "../utils/common": 41,
                    "./adler32": 43,
                    "./crc32": 45,
                    "./inffast": 48,
                    "./inftrees": 50
                }
            ],
            50: [
                function(t, h, l) {
                    const o = t("../utils/common");
                    const s = [
                        3,
                        4,
                        5,
                        6,
                        7,
                        8,
                        9,
                        10,
                        11,
                        13,
                        15,
                        17,
                        19,
                        23,
                        27,
                        31,
                        35,
                        43,
                        51,
                        59,
                        67,
                        83,
                        99,
                        115,
                        131,
                        163,
                        195,
                        227,
                        258,
                        0,
                        0
                    ];
                    const i = [
                        16,
                        16,
                        16,
                        16,
                        16,
                        16,
                        16,
                        16,
                        17,
                        17,
                        17,
                        17,
                        18,
                        18,
                        18,
                        18,
                        19,
                        19,
                        19,
                        19,
                        20,
                        20,
                        20,
                        20,
                        21,
                        21,
                        21,
                        21,
                        16,
                        72,
                        78
                    ];
                    const m = [
                        1,
                        2,
                        3,
                        4,
                        5,
                        7,
                        9,
                        13,
                        17,
                        25,
                        33,
                        49,
                        65,
                        97,
                        129,
                        193,
                        257,
                        385,
                        513,
                        769,
                        1025,
                        1537,
                        2049,
                        3073,
                        4097,
                        6145,
                        8193,
                        12289,
                        16385,
                        24577,
                        0,
                        0
                    ];
                    const g = [
                        16,
                        16,
                        16,
                        16,
                        17,
                        17,
                        18,
                        18,
                        19,
                        19,
                        20,
                        20,
                        21,
                        21,
                        22,
                        22,
                        23,
                        23,
                        24,
                        24,
                        25,
                        25,
                        26,
                        26,
                        27,
                        27,
                        28,
                        28,
                        29,
                        29,
                        64,
                        64
                    ];
                    h.exports = function(x, c, d, a, b, f, v, y) {
                        let k;
                        let _;
                        let A;
                        let I;
                        let M;
                        let R;
                        let L;
                        let B;
                        let O;
                        const y_bits = y.bits;
                        let j = 0;
                        let D = 0;
                        let u = 0;
                        let w = 0;
                        let C = 0;
                        let E = 0;
                        let H = 0;
                        let P = 0;
                        let U = 0;
                        let F = 0;
                        let T = null;
                        let J = 0;
                        const Q = new o.Buf16(16);
                        const X = new o.Buf16(16);
                        let le = null;
                        let fe = 0;
                        for(j = 0; j <= 15; j++){
                            Q[j] = 0;
                        }
                        for(D = 0; D < a; D++){
                            Q[c[d + D]]++;
                        }
                        C = y_bits;
                        for(w = 15; w >= 1 && Q[w] === 0; w--);
                        if (w < C) {
                            C = w;
                        }
                        if (w === 0) {
                            b[f++] = 20971520;
                            b[f++] = 20971520;
                            y.bits = 1;
                            return 0;
                        }
                        for(u = 1; u < w && Q[u] === 0; u++);
                        if (C < u) {
                            C = u;
                        }
                        for(j = P = 1; j <= 15; j++){
                            P <<= 1;
                            if ((P -= Q[j]) < 0) {
                                return -1;
                            }
                        }
                        if (P > 0 && (x === 0 || w !== 1)) {
                            return -1;
                        }
                        X[1] = 0;
                        for(j = 1; j < 15; j++){
                            X[j + 1] = X[j] + Q[j];
                        }
                        for(D = 0; D < a; D++){
                            if (c[d + D] !== 0) {
                                v[X[c[d + D]]++] = D;
                            }
                        }
                        R = x === 0 ? (T = le = v, 19) : x === 1 ? (T = s, J -= 257, le = i, fe -= 257, 256) : (T = m, le = g, -1);
                        j = u;
                        M = f;
                        F = 0;
                        D = 0;
                        H = 0;
                        A = -1;
                        I = (U = 1 << (E = C)) - 1;
                        if (x === 1 && U > 852 || x === 2 && U > 592) {
                            return 1;
                        }
                        while(true){
                            L = j - H;
                            O = v[D] < R ? (B = 0, v[D]) : v[D] > R ? (B = le[fe + v[D]], T[J + v[D]]) : (B = 96, 0);
                            k = 1 << j - H;
                            for(u = _ = 1 << E; b[M + (F >> H) + (_ -= k)] = L << 24 | B << 16 | O | 0, _ !== 0;);
                            for(k = 1 << j - 1; F & k;){
                                k >>= 1;
                            }
                            if (k !== 0) {
                                F &= k - 1;
                                F += k;
                            } else {
                                F = 0;
                            }
                            D++;
                            if (--Q[j] == 0) {
                                if (j === w) {
                                    break;
                                }
                                j = c[d + v[D]];
                            }
                            if (C < j && (F & I) !== A) {
                                if (H === 0) {
                                    H = C;
                                }
                                M += u;
                                for(P = 1 << (E = j - H); E + H < w && !((P -= Q[E + H]) <= 0);){
                                    E++;
                                    P <<= 1;
                                }
                                U += 1 << E;
                                if (x === 1 && U > 852 || x === 2 && U > 592) {
                                    return 1;
                                }
                                b[A = F & I] = C << 24 | E << 16 | M - f | 0;
                            }
                        }
                        if (F !== 0) {
                            b[M + F] = j - H << 24 | 64 << 16 | 0;
                        }
                        y.bits = C;
                        return 0;
                    };
                },
                {
                    "../utils/common": 41
                }
            ],
            51: [
                function(t, h, l) {
                    h.exports = {
                        2: "need dictionary",
                        1: "stream end",
                        0: "",
                        "-1": "file error",
                        "-2": "stream error",
                        "-3": "data error",
                        "-4": "insufficient memory",
                        "-5": "buffer error",
                        "-6": "incompatible version"
                    };
                },
                {}
            ],
            52: [
                function(t, h, l) {
                    const o = t("../utils/common");
                    const s = 0;
                    const i = 1;
                    function m(S) {
                        for(let z = S.length; --z >= 0;){
                            S[z] = 0;
                        }
                    }
                    const g = 0;
                    const x = 29;
                    const c = 256;
                    const d = c + 1 + x;
                    const a = 30;
                    const b = 19;
                    const f = 2 * d + 1;
                    const v = 15;
                    const y = 16;
                    const k = 7;
                    const _ = 256;
                    const A = 16;
                    const I = 17;
                    const M = 18;
                    const R = [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        1,
                        1,
                        1,
                        1,
                        2,
                        2,
                        2,
                        2,
                        3,
                        3,
                        3,
                        3,
                        4,
                        4,
                        4,
                        4,
                        5,
                        5,
                        5,
                        5,
                        0
                    ];
                    const L = [
                        0,
                        0,
                        0,
                        0,
                        1,
                        1,
                        2,
                        2,
                        3,
                        3,
                        4,
                        4,
                        5,
                        5,
                        6,
                        6,
                        7,
                        7,
                        8,
                        8,
                        9,
                        9,
                        10,
                        10,
                        11,
                        11,
                        12,
                        12,
                        13,
                        13
                    ];
                    const B = [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        2,
                        3,
                        7
                    ];
                    const O = [
                        16,
                        17,
                        18,
                        0,
                        8,
                        7,
                        9,
                        6,
                        10,
                        5,
                        11,
                        4,
                        12,
                        3,
                        13,
                        2,
                        14,
                        1,
                        15
                    ];
                    const V = new Array(2 * (d + 2));
                    m(V);
                    const j = new Array(2 * a);
                    m(j);
                    const D = new Array(512);
                    m(D);
                    const u = new Array(256);
                    m(u);
                    const w = new Array(x);
                    m(w);
                    let C;
                    let E;
                    let H;
                    const P = new Array(a);
                    function U(S, z, q, K, $) {
                        this.static_tree = S;
                        this.extra_bits = z;
                        this.extra_base = q;
                        this.elems = K;
                        this.max_length = $;
                        this.has_stree = S && S.length;
                    }
                    function F(S, z) {
                        this.dyn_tree = S;
                        this.max_code = 0;
                        this.stat_desc = z;
                    }
                    function T(S) {
                        if (S < 256) {
                            return D[S];
                        }
                        return D[256 + (S >>> 7)];
                    }
                    function J(S, z) {
                        S.pending_buf[S.pending++] = 255 & z;
                        S.pending_buf[S.pending++] = z >>> 8 & 255;
                    }
                    function Q(S, z, q) {
                        if (S.bi_valid > y - q) {
                            S.bi_buf |= z << S.bi_valid & 65535;
                            J(S, S.bi_buf);
                            S.bi_buf = z >> y - S.bi_valid;
                            S.bi_valid += q - y;
                        } else {
                            S.bi_buf |= z << S.bi_valid & 65535;
                            S.bi_valid += q;
                        }
                    }
                    function X(S, z, q) {
                        Q(S, q[2 * z], q[2 * z + 1]);
                    }
                    function le(S, z) {
                        let q = 0;
                        while(q |= 1 & S, S >>>= 1, q <<= 1, --z > 0);
                        return q >>> 1;
                    }
                    function fe(S, z, q) {
                        let K;
                        let $;
                        const Y = new Array(v + 1);
                        let te = 0;
                        for(K = 1; K <= v; K++){
                            Y[K] = te = te + q[K - 1] << 1;
                        }
                        for($ = 0; $ <= z; $++){
                            const ee = S[2 * $ + 1];
                            if (ee !== 0) {
                                S[2 * $] = le(Y[ee]++, ee);
                            }
                        }
                    }
                    function ae(S) {
                        let z;
                        for(z = 0; z < d; z++){
                            S.dyn_ltree[2 * z] = 0;
                        }
                        for(z = 0; z < a; z++){
                            S.dyn_dtree[2 * z] = 0;
                        }
                        for(z = 0; z < b; z++){
                            S.bl_tree[2 * z] = 0;
                        }
                        S.dyn_ltree[2 * _] = 1;
                        S.opt_len = S.static_len = 0;
                        S.last_lit = S.matches = 0;
                    }
                    function ie(S) {
                        if (S.bi_valid > 8) {
                            J(S, S.bi_buf);
                        } else if (S.bi_valid > 0) {
                            S.pending_buf[S.pending++] = S.bi_buf;
                        }
                        S.bi_buf = 0;
                        S.bi_valid = 0;
                    }
                    function he(S, z, q, depth) {
                        const $ = 2 * z;
                        const Y = 2 * q;
                        return S[$] < S[Y] || S[$] === S[Y] && depth[z] <= depth[q];
                    }
                    function ue(S, z, q) {
                        for(var K = S.heap[q], $ = q << 1; $ <= S.heap_len && ($ < S.heap_len && he(z, S.heap[$ + 1], S.heap[$], S.depth) && $++, !he(z, K, S.heap[$], S.depth));){
                            S.heap[q] = S.heap[$];
                            q = $;
                            $ <<= 1;
                        }
                        S.heap[q] = K;
                    }
                    function Ee(S, z, q) {
                        let K;
                        let $;
                        let Y;
                        let te;
                        let ee = 0;
                        if (S.last_lit !== 0) {
                            while(K = S.pending_buf[S.d_buf + 2 * ee] << 8 | S.pending_buf[S.d_buf + 2 * ee + 1], $ = S.pending_buf[S.l_buf + ee], ee++, K === 0 ? X(S, $, z) : (X(S, (Y = u[$]) + c + 1, z), (te = R[Y]) !== 0 && Q(S, $ -= w[Y], te), X(S, Y = T(--K), q), (te = L[Y]) !== 0 && Q(S, K -= P[Y], te)), ee < S.last_lit);
                        }
                        X(S, _, z);
                    }
                    function Se(S, z) {
                        let q;
                        let K;
                        let $;
                        const z_dyn_tree = z.dyn_tree;
                        const static_tree = z.stat_desc.static_tree;
                        const has_stree = z.stat_desc.has_stree;
                        const elems = z.stat_desc.elems;
                        let me = -1;
                        S.heap_len = 0;
                        S.heap_max = f;
                        for(q = 0; q < elems; q++){
                            if (z_dyn_tree[2 * q] !== 0) {
                                S.heap[++S.heap_len] = me = q;
                                S.depth[q] = 0;
                            } else {
                                z_dyn_tree[2 * q + 1] = 0;
                            }
                        }
                        while(S.heap_len < 2){
                            z_dyn_tree[2 * ($ = S.heap[++S.heap_len] = me < 2 ? ++me : 0)] = 1;
                            S.depth[$] = 0;
                            S.opt_len--;
                            if (has_stree) {
                                S.static_len -= static_tree[2 * $ + 1];
                            }
                        }
                        z.max_code = me;
                        for(q = S.heap_len >> 1; q >= 1; q--){
                            ue(S, z_dyn_tree, q);
                        }
                        for($ = elems; q = S.heap[1], S.heap[1] = S.heap[S.heap_len--], ue(S, z_dyn_tree, 1), K = S.heap[1], S.heap[--S.heap_max] = q, S.heap[--S.heap_max] = K, z_dyn_tree[2 * $] = z_dyn_tree[2 * q] + z_dyn_tree[2 * K], S.depth[$] = (S.depth[q] >= S.depth[K] ? S.depth[q] : S.depth[K]) + 1, z_dyn_tree[2 * q + 1] = z_dyn_tree[2 * K + 1] = $, S.heap[1] = $++, ue(S, z_dyn_tree, 1), S.heap_len >= 2;);
                        S.heap[--S.heap_max] = S.heap[1];
                        ((oe, ke)=>{
                            let qe;
                            let Fe;
                            let Xe;
                            let pe;
                            let at;
                            let gt;
                            const { dyn_tree, max_code } = ke;
                            const static_tree = ke.stat_desc.static_tree;
                            const has_stree = ke.stat_desc.has_stree;
                            const extra_bits = ke.stat_desc.extra_bits;
                            const extra_base = ke.stat_desc.extra_base;
                            const max_length = ke.stat_desc.max_length;
                            let it = 0;
                            for(pe = 0; pe <= v; pe++){
                                oe.bl_count[pe] = 0;
                            }
                            dyn_tree[2 * oe.heap[oe.heap_max] + 1] = 0;
                            for(qe = oe.heap_max + 1; qe < f; qe++){
                                if (max_length < (pe = dyn_tree[2 * dyn_tree[2 * (Fe = oe.heap[qe]) + 1] + 1] + 1)) {
                                    pe = max_length;
                                    it++;
                                }
                                dyn_tree[2 * Fe + 1] = pe;
                                if (!(max_code < Fe)) {
                                    oe.bl_count[pe]++;
                                    at = 0;
                                    if (extra_base <= Fe) {
                                        at = extra_bits[Fe - extra_base];
                                    }
                                    gt = dyn_tree[2 * Fe];
                                    oe.opt_len += gt * (pe + at);
                                    if (has_stree) {
                                        oe.static_len += gt * (static_tree[2 * Fe + 1] + at);
                                    }
                                }
                            }
                            if (it !== 0) {
                                do {
                                    for(pe = max_length - 1; oe.bl_count[pe] === 0;){
                                        pe--;
                                    }
                                    oe.bl_count[pe]--;
                                    oe.bl_count[pe + 1] += 2;
                                    oe.bl_count[max_length]--;
                                    it -= 2;
                                }while (it > 0)
                                for(pe = max_length; pe !== 0; pe--){
                                    for(Fe = oe.bl_count[pe]; Fe !== 0;){
                                        if (!(max_code < (Xe = oe.heap[--qe]))) {
                                            if (dyn_tree[2 * Xe + 1] !== pe) {
                                                oe.opt_len += (pe - dyn_tree[2 * Xe + 1]) * dyn_tree[2 * Xe];
                                                dyn_tree[2 * Xe + 1] = pe;
                                            }
                                            Fe--;
                                        }
                                    }
                                }
                            }
                        })(S, z);
                        fe(z_dyn_tree, me, S.bl_count);
                    }
                    function p(S, z, max_code) {
                        let K;
                        let $;
                        let Y = -1;
                        let te = z[1];
                        let ee = 0;
                        let re = 7;
                        let me = 4;
                        if (te === 0) {
                            re = 138;
                            me = 3;
                        }
                        z[2 * (max_code + 1) + 1] = 65535;
                        for(K = 0; K <= max_code; K++){
                            $ = te;
                            te = z[2 * (K + 1) + 1];
                            if (!(++ee < re && $ === te)) {
                                if (ee < me) {
                                    S.bl_tree[2 * $] += ee;
                                } else if ($ !== 0) {
                                    if ($ !== Y) {
                                        S.bl_tree[2 * $]++;
                                    }
                                    S.bl_tree[2 * A]++;
                                } else if (ee <= 10) {
                                    S.bl_tree[2 * I]++;
                                } else {
                                    S.bl_tree[2 * M]++;
                                }
                                Y = $;
                                me = (ee = 0) === te ? (re = 138, 3) : $ === te ? (re = 6, 3) : (re = 7, 4);
                            }
                        }
                    }
                    function Z(S, z, q) {
                        let K;
                        let $;
                        let Y = -1;
                        let te = z[1];
                        let ee = 0;
                        let re = 7;
                        let me = 4;
                        if (te === 0) {
                            re = 138;
                            me = 3;
                        }
                        for(K = 0; K <= q; K++){
                            $ = te;
                            te = z[2 * (K + 1) + 1];
                            if (!(++ee < re && $ === te)) {
                                if (ee < me) {
                                    while(X(S, $, S.bl_tree), --ee != 0);
                                } else {
                                    if ($ !== 0) {
                                        if ($ !== Y) {
                                            X(S, $, S.bl_tree);
                                            ee--;
                                        }
                                        X(S, A, S.bl_tree);
                                        Q(S, ee - 3, 2);
                                    } else if (ee <= 10) {
                                        X(S, I, S.bl_tree);
                                        Q(S, ee - 3, 3);
                                    } else {
                                        X(S, M, S.bl_tree);
                                        Q(S, ee - 11, 7);
                                    }
                                }
                                Y = $;
                                me = (ee = 0) === te ? (re = 138, 3) : $ === te ? (re = 6, 3) : (re = 7, 4);
                            }
                        }
                    }
                    m(P);
                    let W = false;
                    function N(S, z, q, K) {
                        Q(S, (g << 1) + (K ? 1 : 0), 3);
                        (($, Y, te, ee)=>{
                            ie($);
                            J($, te);
                            J($, ~te);
                            o.arraySet($.pending_buf, $.window, Y, te, $.pending);
                            $.pending += te;
                        })(S, z, q);
                    }
                    l._tr_init = function(S) {
                        if (!W) {
                            (()=>{
                                let z;
                                let q;
                                let K;
                                let $;
                                let Y;
                                const te = new Array(v + 1);
                                for($ = K = 0; $ < x - 1; $++){
                                    w[$] = K;
                                    for(z = 0; z < 1 << R[$]; z++){
                                        u[K++] = $;
                                    }
                                }
                                u[K - 1] = $;
                                for($ = Y = 0; $ < 16; $++){
                                    P[$] = Y;
                                    for(z = 0; z < 1 << L[$]; z++){
                                        D[Y++] = $;
                                    }
                                }
                                for(Y >>= 7; $ < a; $++){
                                    P[$] = Y << 7;
                                    for(z = 0; z < 1 << L[$] - 7; z++){
                                        D[256 + Y++] = $;
                                    }
                                }
                                for(q = 0; q <= v; q++){
                                    te[q] = 0;
                                }
                                for(z = 0; z <= 143;){
                                    V[2 * z + 1] = 8;
                                    z++;
                                    te[8]++;
                                }
                                while(z <= 255){
                                    V[2 * z + 1] = 9;
                                    z++;
                                    te[9]++;
                                }
                                while(z <= 279){
                                    V[2 * z + 1] = 7;
                                    z++;
                                    te[7]++;
                                }
                                while(z <= 287){
                                    V[2 * z + 1] = 8;
                                    z++;
                                    te[8]++;
                                }
                                fe(V, d + 1, te);
                                for(z = 0; z < a; z++){
                                    j[2 * z + 1] = 5;
                                    j[2 * z] = le(z, 5);
                                }
                                C = new U(V, R, c + 1, d, v);
                                E = new U(j, L, 0, a, v);
                                H = new U(new Array(0), B, 0, b, k);
                            })();
                            W = true;
                        }
                        S.l_desc = new F(S.dyn_ltree, C);
                        S.d_desc = new F(S.dyn_dtree, E);
                        S.bl_desc = new F(S.bl_tree, H);
                        S.bi_buf = 0;
                        S.bi_valid = 0;
                        ae(S);
                    };
                    l._tr_stored_block = N;
                    l._tr_flush_block = function(S, z, q, K) {
                        let $;
                        let Y;
                        let te = 0;
                        if (S.level > 0) {
                            if (S.strm.data_type === 2) {
                                S.strm.data_type = ((ee)=>{
                                    let re;
                                    let me = 4093624447;
                                    for(re = 0; re <= 31; re++, me >>>= 1){
                                        if (1 & me && ee.dyn_ltree[2 * re] !== 0) {
                                            return s;
                                        }
                                    }
                                    if (ee.dyn_ltree[18] !== 0 || ee.dyn_ltree[20] !== 0 || ee.dyn_ltree[26] !== 0) {
                                        return i;
                                    }
                                    for(re = 32; re < c; re++){
                                        if (ee.dyn_ltree[2 * re] !== 0) {
                                            return i;
                                        }
                                    }
                                    return s;
                                })(S);
                            }
                            Se(S, S.l_desc);
                            Se(S, S.d_desc);
                            te = ((ee)=>{
                                let re;
                                p(ee, ee.dyn_ltree, ee.l_desc.max_code);
                                p(ee, ee.dyn_dtree, ee.d_desc.max_code);
                                Se(ee, ee.bl_desc);
                                for(re = b - 1; re >= 3 && ee.bl_tree[2 * O[re] + 1] === 0; re--);
                                ee.opt_len += 3 * (re + 1) + 5 + 5 + 4;
                                return re;
                            })(S);
                            $ = S.opt_len + 3 + 7 >>> 3;
                            if ((Y = S.static_len + 3 + 7 >>> 3) <= $) {
                                $ = Y;
                            }
                        } else {
                            $ = Y = q + 5;
                        }
                        if (q + 4 <= $ && z !== -1) {
                            N(S, z, q, K);
                        } else if (S.strategy === 4 || Y === $) {
                            Q(S, 2 + (K ? 1 : 0), 3);
                            Ee(S, V, j);
                        } else {
                            Q(S, 4 + (K ? 1 : 0), 3);
                            ((ee, re, me, oe)=>{
                                let ke;
                                Q(ee, re - 257, 5);
                                Q(ee, me - 1, 5);
                                Q(ee, oe - 4, 4);
                                for(ke = 0; ke < oe; ke++){
                                    Q(ee, ee.bl_tree[2 * O[ke] + 1], 3);
                                }
                                Z(ee, ee.dyn_ltree, re - 1);
                                Z(ee, ee.dyn_dtree, me - 1);
                            })(S, S.l_desc.max_code + 1, S.d_desc.max_code + 1, te + 1);
                            Ee(S, S.dyn_ltree, S.dyn_dtree);
                        }
                        ae(S);
                        if (K) {
                            ie(S);
                        }
                    };
                    l._tr_tally = function(S, z, q) {
                        S.pending_buf[S.d_buf + 2 * S.last_lit] = z >>> 8 & 255;
                        S.pending_buf[S.d_buf + 2 * S.last_lit + 1] = 255 & z;
                        S.pending_buf[S.l_buf + S.last_lit] = 255 & q;
                        S.last_lit++;
                        if (z === 0) {
                            S.dyn_ltree[2 * q]++;
                        } else {
                            S.matches++;
                            z--;
                            S.dyn_ltree[2 * (u[q] + c + 1)]++;
                            S.dyn_dtree[2 * T(z)]++;
                        }
                        return S.last_lit === S.lit_bufsize - 1;
                    };
                    l._tr_align = function(S) {
                        Q(S, 2, 3);
                        X(S, _, V);
                        ((z)=>{
                            if (z.bi_valid === 16) {
                                J(z, z.bi_buf);
                                z.bi_buf = 0;
                                z.bi_valid = 0;
                            } else if (z.bi_valid >= 8) {
                                z.pending_buf[z.pending++] = 255 & z.bi_buf;
                                z.bi_buf >>= 8;
                                z.bi_valid -= 8;
                            }
                        })(S);
                    };
                },
                {
                    "../utils/common": 41
                }
            ],
            53: [
                function(t, h, l) {
                    h.exports = function() {
                        this.input = null;
                        this.next_in = 0;
                        this.avail_in = 0;
                        this.total_in = 0;
                        this.output = null;
                        this.next_out = 0;
                        this.avail_out = 0;
                        this.total_out = 0;
                        this.msg = "";
                        this.state = null;
                        this.data_type = 2;
                        this.adler = 0;
                    };
                },
                {}
            ],
            54: [
                function(t, h, l) {
                    (function(o) {
                        ((s, i)=>{
                            if (!s.setImmediate) {
                                let m;
                                let g;
                                let x;
                                var c;
                                let d = 1;
                                var a = {};
                                var b = false;
                                const f = s.document;
                                let v = Object.getPrototypeOf && Object.getPrototypeOf(s);
                                v = v && v.setTimeout ? v : s;
                                m = Object.prototype.toString.call(s.process) === "[object process]" ? function(A) {
                                    process.nextTick(function() {
                                        k(A);
                                    });
                                } : (()=>{
                                    if (s.postMessage && !s.importScripts) {
                                        let A = true;
                                        const I = s.onmessage;
                                        s.onmessage = function() {
                                            A = false;
                                        };
                                        s.postMessage("", "*");
                                        s.onmessage = I;
                                        return A;
                                    }
                                })() ? (c = `setImmediate\$${Math.random()}\$`, s.addEventListener ? s.addEventListener("message", _, false) : s.attachEvent("onmessage", _), function(A) {
                                    s.postMessage(c + A, "*");
                                }) : s.MessageChannel ? ((x = new MessageChannel).port1.onmessage = function(A) {
                                    k(A.data);
                                }, function(A) {
                                    x.port2.postMessage(A);
                                }) : f && "onreadystatechange" in f.createElement("script") ? (g = f.documentElement, function(A) {
                                    let I = f.createElement("script");
                                    I.onreadystatechange = function() {
                                        k(A);
                                        I.onreadystatechange = null;
                                        g.removeChild(I);
                                        I = null;
                                    };
                                    g.appendChild(I);
                                }) : function(A) {
                                    setTimeout(k, 0, A);
                                };
                                v.setImmediate = function(callback) {
                                    if (typeof callback !== "function") {
                                        callback = new Function(`${callback}`);
                                    }
                                    for(var args = new Array(arguments.length - 1), M = 0; M < args.length; M++){
                                        args[M] = arguments[M + 1];
                                    }
                                    const R = {
                                        callback,
                                        args
                                    };
                                    a[d] = R;
                                    m(d);
                                    return d++;
                                };
                                v.clearImmediate = y;
                            }
                            function y(A) {
                                delete a[A];
                            }
                            function k(A) {
                                if (b) {
                                    setTimeout(k, 0, A);
                                } else {
                                    const I = a[A];
                                    if (I) {
                                        b = true;
                                        try {
                                            (({ callback, args })=>{
                                                switch(args.length){
                                                    case 0:
                                                        callback();
                                                        break;
                                                    case 1:
                                                        callback(args[0]);
                                                        break;
                                                    case 2:
                                                        callback(args[0], args[1]);
                                                        break;
                                                    case 3:
                                                        callback(args[0], args[1], args[2]);
                                                        break;
                                                    default:
                                                        callback.apply(i, args);
                                                }
                                            })(I);
                                        } finally{
                                            y(A);
                                            b = false;
                                        }
                                    }
                                }
                            }
                            function _(A) {
                                if (A.source === s && typeof A.data === "string" && A.data.indexOf(c) === 0) {
                                    k(+A.data.slice(c.length));
                                }
                            }
                        })(typeof self === "undefined" ? o === undefined ? this : o : self);
                    }).call(this, typeof o_1 !== "undefined" ? o_1 : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
                },
                {}
            ]
        }, {}, [
            10
        ])(10));
})(An);
const An_exports = An.exports;
const Rr = n(An_exports);
const En = {
    exports: {}
};
((e, r)=>{
    ((o_1_1, h)=>{
        h();
    })(o_1, ()=>{
        function t(g, x) {
            if (typeof x === "undefined") {
                x = {
                    autoBom: false
                };
            } else if (typeof x !== "object") {
                console.warn("Deprecated: Expected third argument to be a object");
                x = {
                    autoBom: !x
                };
            }
            if (x.autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(g.type)) {
                return new Blob([
                    "\uFEFF",
                    g
                ], {
                    type: g.type
                });
            }
            return g;
        }
        function h(g, x, c) {
            const xmlHttpRequest = new XMLHttpRequest;
            xmlHttpRequest.open("GET", g);
            xmlHttpRequest.responseType = "blob";
            xmlHttpRequest.onload = function() {
                m(xmlHttpRequest.response, x, c);
            };
            xmlHttpRequest.onerror = function() {
                console.error("could not download file");
            };
            xmlHttpRequest.send();
        }
        function l(g) {
            const xmlHttpRequest = new XMLHttpRequest;
            xmlHttpRequest.open("HEAD", g, false);
            try {
                xmlHttpRequest.send();
            } catch  {}
            return xmlHttpRequest.status >= 200 && xmlHttpRequest.status <= 299;
        }
        function o(g) {
            try {
                g.dispatchEvent(new MouseEvent("click"));
            } catch  {
                const x = document.createEvent("MouseEvents");
                x.initMouseEvent("click", true, true, window, 0, 0, 0, 80, 20, false, false, false, false, 0, null);
                g.dispatchEvent(x);
            }
        }
        const s = typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof o_1 === "object" && o_1.global === o_1 ? o_1 : undefined;
        const i = s.navigator && /Macintosh/.test(navigator.userAgent) && /AppleWebKit/.test(navigator.userAgent) && !/Safari/.test(navigator.userAgent);
        var m = s.saveAs || (typeof window !== "object" || window !== s ? function() {} : "download" in HTMLAnchorElement.prototype && !i ? function(g, x, c) {
            const d = s.URL || s.webkitURL;
            const aElement = document.createElement("a");
            x = x || g.name || "download";
            aElement.download = x;
            aElement.rel = "noopener";
            if (typeof g === "string") {
                aElement.href = g;
                if (aElement.origin === location.origin) {
                    o(aElement);
                } else if (l(aElement.href)) {
                    h(g, x, c);
                } else {
                    o(aElement, aElement.target = "_blank");
                }
            } else {
                aElement.href = d.createObjectURL(g);
                setTimeout(()=>{
                    d.revokeObjectURL(aElement.href);
                }, 40000);
                setTimeout(()=>{
                    o(aElement);
                }, 0);
            }
        } : "msSaveOrOpenBlob" in navigator ? function(g, x, c) {
            x = x || g.name || "download";
            if (typeof g !== "string") {
                navigator.msSaveOrOpenBlob(t(g, c), x);
            } else if (l(g)) {
                h(g, x, c);
            } else {
                const d = document.createElement("a");
                d.href = g;
                d.target = "_blank";
                setTimeout(()=>{
                    o(d);
                });
            }
        } : function(g, x, c, d) {
            d = d || open("", "_blank");
            if (d) {
                d.document.title = d.document.body.innerText = "downloading...";
            }
            if (typeof g === "string") {
                return h(g, x, c);
            }
            const a = g.type === "application/octet-stream";
            const b = /constructor/i.test(s.HTMLElement) || s.safari;
            const f = /CriOS\/[\d]+/.test(navigator.userAgent);
            if ((f || a && b || i) && typeof FileReader !== "undefined") {
                const v = new FileReader;
                v.onloadend = function() {
                    let v_result = v.result;
                    v_result = f ? v_result : v_result.replace(/^data:[^;]*;/, "data:attachment/file;");
                    if (d) {
                        d.location.href = v_result;
                    } else {
                        location = v_result;
                    }
                    d = null;
                };
                v.readAsDataURL(g);
            } else {
                const y = s.URL || s.webkitURL;
                const k = y.createObjectURL(g);
                if (d) {
                    d.location = k;
                } else {
                    location.href = k;
                }
                d = null;
                setTimeout(()=>{
                    y.revokeObjectURL(k);
                }, 40000);
            }
        });
        s.saveAs = m.saveAs = m;
        e.exports = m;
    });
})(En);
const En_exports = En.exports;
const $r = n(En_exports);
function Fn(contentType) {
    if (!contentType) {
        throw new Error("`contentType` is required");
    }
    const r = contentType.toLowerCase().replace(/.*\//, "");
    if (!r) {
        throw new Error(`Unsupported \`contentType\`: ${contentType}`);
    }
    return r;
}
function In(e, { sheetId, sheetImages }) {
    return `sheet${sheetId}-image${sheetImages.indexOf(e) + 1}.${Fn(e.contentType)}`;
}
function Tn(e, { attribute }) {
    e = e.replace(Pr, "&amp;").replace(Lr, "&gt;").replace(Mr, "&lt;");
    if (attribute) {
        e = e.replace(Ur, "&apos;").replace(Wr, "&quot;");
    }
    return e;
}
var Pr = /&/g;
var Lr = />/g;
var Mr = /</g;
var Ur = /'/g;
var Wr = /"/g;
const Hr = /((?:[\0-\x08\x0B\f\x0E-\x1F\uFFFD\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))/g;
const Zr = new RegExp("([\\x7F-\\x84]|[\\x86-\\x9F]|[\\uFDD0-\\uFDEF]|(?:\\uD83F[\\uDFFE\\uDFFF])|(?:\\uD87F[\\uDFFE\\uDFFF])|(?:\\uD8BF[\\uDFFE\\uDFFF])|(?:\\uD8FF[\\uDFFE\\uDFFF])|(?:\\uD93F[\\uDFFE\\uDFFF])|(?:\\uD97F[\\uDFFE\\uDFFF])|(?:\\uD9BF[\\uDFFE\\uDFFF])|(?:\\uD9FF[\\uDFFE\\uDFFF])|(?:\\uDA3F[\\uDFFE\\uDFFF])|(?:\\uDA7F[\\uDFFE\\uDFFF])|(?:\\uDABF[\\uDFFE\\uDFFF])|(?:\\uDAFF[\\uDFFE\\uDFFF])|(?:\\uDB3F[\\uDFFE\\uDFFF])|(?:\\uDB7F[\\uDFFE\\uDFFF])|(?:\\uDBBF[\\uDFFE\\uDFFF])|(?:\\uDBFF[\\uDFFE\\uDFFF])(?:[\\0-\\t\\x0B\\f\\x0E-\\u2027\\u202A-\\uD7FF\\uE000-\\uFFFF]|[\\uD800-\\uDBFF][\\uDC00-\\uDFFF]|[\\uD800-\\uDBFF](?![\\uDC00-\\uDFFF])|(?:[^\\uD800-\\uDBFF]|^)[\\uDC00-\\uDFFF]))", "g");
function Dn(e, { removeDiscouragedCharacters = true } = {}) {
    e = e.replace(Hr, "");
    if (removeDiscouragedCharacters) {
        e = e.replace(Zr, "");
    }
    return e;
}
function be(e) {
    return Tn(Dn(e), {
        attribute: true
    });
}
function Gr({ sheets, stickyRowsCount, stickyColumnsCount }) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:mx="http://schemas.microsoft.com/office/mac/excel/2008/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:mv="urn:schemas-microsoft-com:mac:vml" xmlns:x14="http://schemas.microsoft.com/office/spreadsheetml/2009/9/main" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac" xmlns:xm="http://schemas.microsoft.com/office/excel/2006/main"><workbookPr/>${stickyRowsCount || stickyColumnsCount ? "<bookViews><workbookView/></bookViews>" : ""}<sheets>${sheets.map(({ id, name })=>`<sheet name="${be(name)}" sheetId="${id}" r:id="rId${id}"/>`).join("")}</sheets><definedNames/><calcPr/></workbook>`;
}
function qr({ sheets }) {
    return `<?xml version="1.0" ?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map(({ id })=>`<Relationship Id="rId${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${id}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/><Relationship Id="rId${sheets.length + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
}
const Xr = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
function Vr({ sheets, images }) {
    return `<?xml version="1.0" ?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default ContentType="application/xml" Extension="xml"/><Default ContentType="application/vnd.openxmlformats-package.relationships+xml" Extension="rels"/>${sheets.map(({ id })=>`<Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml" PartName="/xl/worksheets/sheet${id}.xml"/>`).join("")}${sheets.map(({ id, images })=>{
        if (images) {
            return `<Override ContentType="application/vnd.openxmlformats-officedocument.drawing+xml" PartName="/xl/drawings/drawing${id}.xml"/>`;
        }
        return "";
    }).join("")}<Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml" PartName="/xl/workbook.xml"/><Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml" PartName="/xl/sharedStrings.xml"/><Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml" PartName="/xl/styles.xml"/>${Yr(images).map(({ fileExtension, contentType })=>`<Default Extension="${fileExtension}" ContentType="${contentType}"/>`).join("")}</Types>`;
}
function Yr(images) {
    if (!images) {
        return [];
    }
    const r = [];
    const t = (a)=>{
        const fileExtension = Fn(a.contentType);
        const f = r.find((v)=>v.fileExtension === fileExtension);
        if (!f) {
            r.push({
                fileExtension,
                contentType: a.contentType
            });
        }
    };
    if (Array.isArray(images[0])) {
        for (const o of images){
            for (const m of o){
                t(m);
            }
        }
    } else {
        for (const c of images){
            t(c);
        }
    }
    return r;
}
function Jr(e, r) {
    let t = typeof Symbol !== "undefined" && e[Symbol.iterator] || e["@@iterator"];
    if (t) {
        return (t = t.call(e)).next.bind(t);
    }
    if (Array.isArray(e) || (t = Qr(e)) || r) {
        if (t) {
            e = t;
        }
        let h = 0;
        return function() {
            if (h >= e.length) {
                return {
                    done: true
                };
            }
            return {
                done: false,
                value: e[h++]
            };
        };
    }
    throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Qr(e, r) {
    if (e) {
        if (typeof e === "string") {
            return Ut(e, r);
        }
        let t = Object.prototype.toString.call(e).slice(8, -1);
        if (t === "Object" && e.constructor) {
            t = e.constructor.name;
        }
        if (t === "Map" || t === "Set") {
            return Array.from(e);
        }
        if (t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) {
            return Ut(e, r);
        }
        return undefined;
    }
}
function Ut(e, r) {
    if (r == null || r > e.length) {
        r = e.length;
    }
    for(var t = 0, h = Array(r); t < r; t++){
        h[t] = e[t];
    }
    return h;
}
function es({ images }) {
    let t = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">';
    let h = 0;
    const l = ()=>{
        const s_value = s.value;
        const g = h + 1;
        const x = (d)=>ns(d, s_value.dpi);
        t += "<xdr:oneCellAnchor>";
        t += "<xdr:from>";
        t += `<xdr:col>${s_value.anchor.column - 1}</xdr:col>`;
        t += `<xdr:colOff>${typeof s_value.offsetX === "number" ? x(s_value.offsetX) : 0}</xdr:colOff>`;
        t += `<xdr:row>${s_value.anchor.row - 1}</xdr:row>`;
        t += `<xdr:rowOff>${typeof s_value.offsetY === "number" ? x(s_value.offsetY) : 0}</xdr:rowOff>`;
        t += "</xdr:from>";
        t += `<xdr:ext cx="${x(s_value.width)}" cy="${x(s_value.height)}"/>`;
        t += "<xdr:pic>";
        t += "<xdr:nvPicPr>";
        t += `<xdr:cNvPr id="${g}" name="${s_value.title ? be(s_value.title) : `Picture ${g}`}" descr="${s_value.description ? be(s_value.description) : ""}"/>`;
        t += "<xdr:cNvPicPr>";
        t += '<a:picLocks noChangeAspect="1"/>';
        t += "</xdr:cNvPicPr>";
        t += "</xdr:nvPicPr>";
        t += "<xdr:blipFill>";
        t += `<a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="rId${g}" cstate="print"/>`;
        t += "<a:stretch>";
        t += "<a:fillRect/>";
        t += "</a:stretch>";
        t += "</xdr:blipFill>";
        t += "<xdr:spPr>";
        t += '<a:prstGeom prst="rect">';
        t += "<a:avLst/>";
        t += "</a:prstGeom>";
        t += "</xdr:spPr>";
        t += "</xdr:pic>";
        t += "<xdr:clientData/>";
        t += "</xdr:oneCellAnchor>";
        h++;
    };
    var s;
    for(const o = Jr(images); !(s = o()).done;){
        l();
    }
    t += "</xdr:wsDr>";
    return t;
}
const Wt = 96;
const ts = 96;
function ns(e, dpi) {
    const t = Wt;
    return Math.round(e * 9525 * (Wt / t) * (ts / dpi));
}
function rs({ images = [], sheetId } = {}) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${images.map((l, o)=>`<Relationship Id="rId${o + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${In(l, {
            sheetId,
            sheetImages: images
        })}"/>`).join("")}</Relationships>`;
}
function ss({ id, images }) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${images ? `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${id}.xml"/>` : ""}</Relationships>`;
}
function zn(e) {
    return Tn(Dn(e), {
        attribute: false
    });
}
function os(e) {
    let r = '<?xml version="1.0"?>';
    r += '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    for (const l of e){
        const o = l.trim().length === l.length ? "" : ' xml:space="preserve"';
        r += `<si><t${o}>`;
        r += zn(l);
        r += "</t></si>";
    }
    r += "</sst>";
    return r;
}
const On = 100;
function ls({ fontFamily, fontSize }) {
    const custom = !!(fontFamily || fontSize);
    if (fontFamily === undefined) {
        fontFamily = "Calibri";
    }
    if (fontSize === undefined) {
        fontSize = 12;
    }
    const formats = [];
    const o = {};
    const styles = [];
    const i = {};
    const fonts = [];
    const g = {};
    const fills = [];
    const c = {};
    const borders = [];
    const a = {};
    fonts.push({
        size: fontSize,
        family: fontFamily,
        custom
    });
    g["-:-"] = 0;
    fills.push({});
    c["-"] = 0;
    borders.push({
        left: {},
        right: {},
        top: {},
        bottom: {}
    });
    a["-:-/-:-/-:-/-:-"] = 0;
    fills.push({
        gray125: true
    });
    function getStyle({ align, alignVertical, textRotation, indent, wrap, fontFamily: fontFamily_1, fontSize: fontSize_1, fontWeight, fontStyle, color, backgroundColor, borderColor, borderStyle, leftBorderColor, leftBorderStyle, rightBorderColor, rightBorderStyle, topBorderColor, topBorderStyle, bottomBorderColor, bottomBorderStyle }, v) {
        const v_format = v.format;
        const J = `${fontFamily_1 || "-"}:${fontSize_1 || "-"}:${fontWeight || "-"}:${fontStyle || "-"}:${color || "-"}`;
        const Q = backgroundColor || "-";
        const X = `${topBorderColor || borderColor || "-"}:${topBorderStyle || borderStyle || "-"}/${rightBorderColor || borderColor || "-"}:${rightBorderStyle || borderStyle || "-"}/${bottomBorderColor || borderColor || "-"}:${bottomBorderStyle || borderStyle || "-"}/${leftBorderColor || borderColor || "-"}:${leftBorderStyle || borderStyle || "-"}`;
        const le = `${align || "-"}/${alignVertical || "-"}/${textRotation || "-"}/${indent || "-"}/${wrap || "-"}/${v_format || "-"}/${J}/${Q}/${X}`;
        const fe = i[le];
        if (fe !== undefined) {
            return fe;
        }
        let formatId;
        if (v_format) {
            formatId = o[v_format];
            if (formatId === undefined) {
                formatId = o[v_format] = String(On + formats.length);
                formats.push(v_format);
            }
        }
        let fontId = custom ? 0 : undefined;
        if (fontFamily_1 || fontSize_1 || fontWeight || fontStyle || color) {
            fontId = g[J];
            if (fontId === undefined) {
                fontId = g[J] = String(fonts.length);
                fonts.push({
                    custom: true,
                    size: fontSize_1 || fontSize,
                    family: fontFamily_1 || fontFamily,
                    weight: fontWeight,
                    style: fontStyle,
                    color
                });
            }
        }
        let fillId;
        if (backgroundColor) {
            fillId = c[Q];
            if (fillId === undefined) {
                fillId = c[Q] = String(fills.length);
                fills.push({
                    color: backgroundColor
                });
            }
        }
        let borderId;
        if (borderColor || borderStyle || leftBorderColor || leftBorderStyle || rightBorderColor || rightBorderStyle || topBorderColor || topBorderStyle || bottomBorderColor || bottomBorderStyle) {
            borderId = a[X];
            if (borderId === undefined) {
                borderId = a[X] = String(borders.length);
                borders.push({
                    left: {
                        style: leftBorderStyle || borderStyle,
                        color: leftBorderColor || borderColor
                    },
                    right: {
                        style: rightBorderStyle || borderStyle,
                        color: rightBorderColor || borderColor
                    },
                    top: {
                        style: topBorderStyle || borderStyle,
                        color: topBorderColor || borderColor
                    },
                    bottom: {
                        style: bottomBorderStyle || borderStyle,
                        color: bottomBorderColor || borderColor
                    }
                });
            }
        }
        styles.push({
            fontId,
            fillId,
            borderId,
            align,
            alignVertical,
            textRotation,
            indent,
            wrap,
            formatId
        });
        return i[le] = String(styles.length - 1);
    }
    getStyle({}, {});
    return {
        getStyles: function() {
            return {
                formats,
                styles,
                fonts,
                fills,
                borders
            };
        },
        getStyle
    };
}
function ds({ formats, styles, fonts, fills, borders }) {
    let s = '<?xml version="1.0" ?>';
    s += '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    if (formats.length > 0) {
        s += `<numFmts count="${formats.length}">`;
        for(let i = 0; i < formats.length; i++){
            s += `<numFmt numFmtId="${On + i}" formatCode="${be(formats[i])}"/>`;
        }
        s += "</numFmts>";
    }
    s += `<fonts count="${fonts.length}">`;
    for (const x of fonts){
        const { size, family, color, weight, style, custom } = x;
        s += "<font>";
        s += `<sz val="${size}"/>`;
        s += `<color ${color ? `rgb="${be(wt(color))}"` : 'theme="1"'}/>`;
        s += `<name val="${be(family)}"/>`;
        s += '<family val="2"/>';
        if (!custom) {
            s += '<scheme val="minor"/>';
        }
        if (weight === "bold") {
            s += "<b/>";
        }
        if (style === "italic") {
            s += "<i/>";
        }
        s += "</font>";
    }
    s += "</fonts>";
    s += `<fills count="${fills.length}">`;
    for (const _ of fills){
        const { color, gray125 } = _;
        s += "<fill>";
        if (color) {
            s += '<patternFill patternType="solid">';
            s += `<fgColor rgb="${be(wt(color))}"/>`;
            s += '<bgColor indexed="64"/>';
            s += "</patternFill>";
        } else if (gray125) {
            s += '<patternFill patternType="gray125"/>';
        } else {
            s += '<patternFill patternType="none"/>';
        }
        s += "</fill>";
    }
    s += "</fills>";
    s += `<borders count="${borders.length}">`;
    for (const L of borders){
        const { left, right, top, bottom } = L;
        const D = (fe, { style, color })=>{
            if (color && !style) {
                style = "thin";
            }
            const ue = !!color;
            return `<${fe}${style ? ` style="${be(style)}"` : ""}${ue ? ">" : "/>"}${color ? `<color rgb="${be(wt(color))}"/>` : ""}${ue ? `</${fe}>` : ""}`;
        };
        s += "<border>";
        s += D("left", left);
        s += D("right", right);
        s += D("top", top);
        s += D("bottom", bottom);
        s += "<diagonal/>";
        s += "</border>";
    }
    s += "</borders>";
    s += `<cellXfs count="${styles.length}">`;
    for (const C of styles){
        const { fontId, fillId, borderId, align, alignVertical, textRotation, indent, wrap, formatId } = C;
        s += `<xf ${[
            formatId !== undefined ? `numFmtId="${formatId}"` : undefined,
            formatId !== undefined ? 'applyNumberFormat="1"' : undefined,
            fontId !== undefined ? `fontId="${fontId}"` : undefined,
            fontId !== undefined ? 'applyFont="1"' : undefined,
            fillId !== undefined ? `fillId="${fillId}"` : undefined,
            fillId !== undefined ? 'applyFill="1"' : undefined,
            borderId !== undefined ? `borderId="${borderId}"` : undefined,
            borderId !== undefined ? 'applyBorder="1"' : undefined,
            align || alignVertical || textRotation || indent || wrap ? 'applyAlignment="1"' : undefined
        ].filter((le)=>le).join(" ")}>${align || alignVertical || textRotation || indent || wrap ? `<alignment${align ? ` horizontal="${be(align)}"` : ""}${alignVertical ? ` vertical="${be(alignVertical)}"` : ""}${textRotation ? ` textRotation="${hs(us(textRotation))}"` : ""}${indent ? ` indent="${be(String(indent))}"` : ""}${wrap ? ' wrapText="1"' : ""}/>` : ""}</xf>`;
    }
    s += "</cellXfs>";
    s += "</styleSheet>";
    return s;
}
function wt(color) {
    if (color[0] !== "#") {
        throw new Error(`Color "${color}" must start with a "#"`);
    }
    return `FF${color.slice(1).toUpperCase()}`;
}
function us(textRotation) {
    if (!(textRotation >= -90 && textRotation <= 90)) {
        throw new Error(`Unsupported text rotation angle: ${textRotation}. Values from -90 to 90 are supported.`);
    }
    return textRotation;
}
function hs(e) {
    if (e < 0) {
        return 90 - e;
    }
    return e;
}
function et(e) {
    return Object.keys(e).map((r)=>`${r}="${be(String(e[r]))}"`).reduce((acc, item)=>`${acc} ${item}`, "");
}
function ft(e, r) {
    return `${Rn(e)}${r}`;
}
const Gt = 26;
function Rn(e) {
    if (typeof e !== "number") {
        return "";
    }
    const r = Math.floor(e / Gt);
    const t = String.fromCharCode(97 + e % Gt).toUpperCase();
    if (r === 0) {
        return t;
    }
    return Rn(r - 1) + t;
}
const ms = 70 * 365 + 19;
const fs = 60 * 60 * 1000;
const ps = 24 * fs;
function gs(e) {
    return e.getTime() / ps + ms;
}
function _s(e, r, t, h, l, getSharedString) {
    if (t === null && !l) {
        return "";
    }
    const s = {
        r: ft(r, e)
    };
    if (l) {
        s.s = l;
    }
    if (t === null) {
        return `<c${et(s)}/>`;
    }
    if (h === Date && !l) {
        throw new Error('No "format" has been specified for a Date cell');
    }
    const i = js(h, t, getSharedString);
    const m = ks(h);
    if (m) {
        s.t = m;
    }
    const g = Ns(h);
    const [c, d] = g;
    return `<c${et(s)}>${c}${i}${d}</c>`;
}
function ks(e) {
    switch(e){
        case String:
            return "s";
        case Number:
            return;
        case Date:
            return;
        case Boolean:
            return "b";
        case "Formula":
            return;
        default:
            throw new Error(`Unknown schema type: ${e && e.name || e}`);
    }
}
function js(e, r, t) {
    switch(e){
        case String:
            if (typeof r !== "string") {
                throw new Error(`Invalid cell value: ${r}. Expected a string`);
            }
            return t(r);
        case Number:
            if (typeof r !== "number") {
                throw new Error(`Invalid cell value: ${r}. Expected a number`);
            }
            return String(r);
        case Date:
            if (!(r instanceof Date)) {
                throw new Error(`Invalid cell value: ${r}. Expected a Date`);
            }
            return String(gs(r));
        case Boolean:
            if (typeof r !== "boolean") {
                throw new Error(`Invalid cell value: ${r}. Expected a boolean`);
            }
            if (r) {
                return "1";
            }
            return "0";
        case "Formula":
            if (typeof r !== "string") {
                throw new Error(`Invalid cell value: ${r}. Expected a string`);
            }
            return zn(r);
        default:
            throw new Error(`Unknown schema type: ${e && e.name || e}`);
    }
}
const Ss = /</g;
function Ns(e) {
    const r = Cs(e);
    const t = r.replace(Ss, "</");
    return [
        r,
        t
    ];
}
function Cs(e) {
    switch(e){
        case "Formula":
            return "<f>";
        default:
            return "<v>";
    }
}
function Bn({ align, alignVertical, textRotation, indent, wrap, fontFamily, fontSize, fontWeight, fontStyle, color, backgroundColor, borderColor, borderStyle, leftBorderColor, leftBorderStyle, rightBorderColor, rightBorderStyle, topBorderColor, topBorderStyle, bottomBorderColor, bottomBorderStyle }) {
    if (align || alignVertical || textRotation || indent || wrap || fontFamily || fontSize || fontWeight || fontStyle || color || backgroundColor || borderColor || borderStyle || leftBorderColor || leftBorderStyle || rightBorderColor || rightBorderStyle || topBorderColor || topBorderStyle || bottomBorderColor || bottomBorderStyle) {
        return As({
            align,
            alignVertical,
            textRotation,
            indent,
            wrap,
            fontFamily,
            fontSize,
            fontWeight,
            fontStyle,
            color,
            backgroundColor,
            borderColor,
            borderStyle,
            leftBorderColor,
            leftBorderStyle,
            rightBorderColor,
            rightBorderStyle,
            topBorderColor,
            topBorderStyle,
            bottomBorderColor,
            bottomBorderStyle
        });
    }
}
function As(e) {
    const r = {};
    for(const t in e){
        if (e[t] !== undefined) {
            r[t] = e[t];
        }
    }
    return r;
}
function Es(e, r, { getStyle, getSharedString, customFont, dateFormat, usesSchema }) {
    const r_2 = r + 1;
    let g;
    const x = e.map((d, a)=>{
        if (d == null) {
            return "";
        }
        const d_height = d.height;
        const f = Bn(d);
        let d_type = d.type;
        let d_value = d.value;
        let d_format = d.format;
        if (Fs(d_value)) {
            d_value = null;
        } else {
            if (d_type === undefined) {
                if (!usesSchema) {
                    d_type = Is(d_value);
                }
                if (d_type === undefined) {
                    d_type = String;
                    d_value = String(d_value);
                }
            }
        }
        if (d_format) {
            if (d_type !== Date && d_type !== Number && d_type !== String && d_type !== "Formula") {
                throw new Error('`format` can only be used on `Date`, `Number`, `String` or `"Formula"` cells');
            }
            if (d_type === String && d_format !== "@") {
                throw new Error('`String` cells only support "@" `format`');
            }
        } else {
            if (d_type === Date) {
                d_format = dateFormat;
            }
        }
        let _;
        if (d_format || customFont || f) {
            _ = getStyle(f || {}, {
                format: d_format
            });
        }
        if (d_height && (g === undefined || g < d_height)) {
            g = d_height;
        }
        return _s(r_2, a, d_value, d_type, _, getSharedString);
    }).join("");
    const c = {
        r: r_2
    };
    if (g) {
        c.ht = g;
        c.customHeight = 1;
    }
    return `<row${et(c)}>${x}</row>`;
}
function Fs(e) {
    return e == null || e === "";
}
function Is(e) {
    switch(typeof e){
        case "string":
            return String;
        case "number":
            return Number;
        case "boolean":
            return Boolean;
        default:
            if (e instanceof Date) {
                return Date;
            }
    }
}
function Bs(e, { schema, getHeaderStyle, getStyle, getSharedString, customFont, dateFormat }) {
    if (schema) {
        let m = [];
        for (const c of schema){
            if (c.column) {
                m = [
                    schema.map((d)=>({
                            type: String,
                            value: d.column,
                            align: d.align,
                            ...getHeaderStyle ? getHeaderStyle(d) : $s
                        }))
                ];
                break;
            }
        }
        e = m.concat(e.map((d)=>schema.map((a)=>({
                    ...a,
                    ...a.getCellStyle ? a.getCellStyle(d) : undefined,
                    value: a.value(d)
                }))));
    }
    return e.map((d, a)=>Es(d, a, {
            getStyle,
            getSharedString,
            customFont,
            dateFormat,
            usesSchema: schema !== undefined
        })).join("");
}
var $s = {
    fontWeight: "bold"
};
const Ps = 14;
function Ls(e, r) {
    if (!e || (e.type === Date && !e.width && (e.width = Ps), !e.width)) {
        return "";
    }
    const t = r + 1;
    return `<col min="${t}" max="${t}" width="${e.width}" customWidth="1"/>`;
}
function Ms({ schema, columns }) {
    if (schema || columns) {
        const h = (schema || columns).map(Ls).join("");
        if (h) {
            return `<cols>${h}</cols>`;
        }
    }
    return "";
}
function Us(e, { schema }) {
    const mergedCells = [];
    if (schema) {
        return {
            data: e,
            mergedCells
        };
    }
    let cloneData = function() {
        e = e.slice();
        for(let b = 0; b < e.length;){
            e[b] = e[b].slice();
            b++;
        }
        cloneData = function() {
            return e;
        };
        return e;
    };
    for(let rowIndex = 0; rowIndex < e.length;){
        for(let s = e[rowIndex], columnIndex = 0; columnIndex < s.length;){
            const m = s[columnIndex];
            if (m) {
                const g = m.span;
                const span = g === undefined ? 1 : g;
                const c = m.rowSpan;
                const rowSpan = c === undefined ? 1 : c;
                if (span > 1 || rowSpan > 1) {
                    Ws({
                        data: e,
                        rowIndex,
                        columnIndex,
                        span,
                        rowSpan,
                        cloneData
                    });
                    mergedCells.push([
                        [
                            rowIndex,
                            columnIndex
                        ],
                        [
                            rowIndex + (rowSpan ? rowSpan - 1 : 0),
                            columnIndex + (span ? span - 1 : 0)
                        ]
                    ]);
                }
            }
            columnIndex++;
        }
        rowIndex++;
    }
    return {
        data: e,
        mergedCells
    };
}
function Ws({ data, rowIndex, columnIndex, span, rowSpan, cloneData }) {
    const i = Bn(data[rowIndex][columnIndex]);
    if (i) {
        data = cloneData();
    }
    for(let m = rowIndex; m <= rowIndex + (rowSpan - 1);){
        for(let g = columnIndex; g <= columnIndex + (span - 1);){
            const x = data[m][g];
            if (m > rowIndex || g > columnIndex) {
                if (x != null) {
                    throw new Error(`[write-excel-file] When using \`span\` or \`rowSpan\` parameters, all hidden overlapped cells should be represented by \`null\`s or \`undefined\`s. Cell at row ${rowIndex + 1} and column ${columnIndex + 1} is configured with \`span\` ${span} and \`rowSpan\` ${rowSpan}. Cell at row ${m + 1} and column ${g + 1} is neither \`null\` nor \`undefined\`: ${JSON.stringify(x)}`);
                }
                if (i) {
                    data[m][g] = i;
                }
            }
            g++;
        }
        m++;
    }
}
function Ks(mergedCells) {
    if (mergedCells.length === 0) {
        return "";
    }
    return `<mergeCells count="${mergedCells.length}">${mergedCells.map(([h, l])=>{
        const o = `${ft(h[1], h[0] + 1)}:${ft(l[1], l[0] + 1)}`;
        return `<mergeCell ref="${o}"/>`;
    }).join("")}</mergeCells>`;
}
function Vs({ sheetId, orientation }) {
    let h = "";
    if (orientation) {
        const l = 0.7;
        const o = 0.7;
        const s = 0.75;
        const i = 0.75;
        const m = 0.3;
        const g = 0.3;
        h += "<pageMargins";
        h += ` left="${l}"`;
        h += ` right="${o}"`;
        h += ` top="${s}"`;
        h += ` bottom="${i}"`;
        h += ` header="${m}"`;
        h += ` footer="${g}"`;
        h += "/>";
    }
    if (orientation) {
        const x = 9;
        h += "<pageSetup";
        h += ` paperSize="${x}"`;
        h += ` orientation="${be(orientation)}"`;
        h += ` r:id="rId${sheetId}"`;
        h += "/>";
    }
    return h;
}
function Ys({ stickyRowsCount, stickyColumnsCount, showGridLines, rightToLeft }) {
    if (!stickyRowsCount && !stickyColumnsCount && showGridLines !== false && !rightToLeft) {
        return "";
    }
    let o = "";
    const s = {
        tabSelected: 1,
        workbookViewId: 0
    };
    if (showGridLines === false) {
        s.showGridLines = false;
    }
    if (rightToLeft) {
        s.rightToLeft = 1;
    }
    const i = {
        ySplit: stickyRowsCount || 0,
        xSplit: stickyColumnsCount || 0,
        topLeftCell: ft(stickyColumnsCount || 0, (stickyRowsCount || 0) + 1),
        activePane: "bottomRight",
        state: "frozen"
    };
    o += "<sheetViews>";
    o += `<sheetView${et(s)}>`;
    o += `<pane${et(i)}/>`;
    o += "</sheetView>";
    o += "</sheetViews>";
    return o;
}
function Js({ images }) {
    if (images) {
        return '<drawing r:id="rId1"/>';
    }
    return "";
}
const Qs = `<?xml version="1.0" ?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:mv="urn:schemas-microsoft-com:mac:vml" xmlns:mx="http://schemas.microsoft.com/office/mac/excel/2008/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:x14="http://schemas.microsoft.com/office/spreadsheetml/2009/9/main" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac" xmlns:xm="http://schemas.microsoft.com/office/excel/2006/main">{views}{columnsDescription}<sheetData>{data}</sheetData>{mergedCellsDescription}{layout}{drawing}</worksheet>`;
function ea(e, { schema, columns, images, getHeaderStyle, getStyle, getSharedString, customFont, dateFormat, orientation, stickyRowsCount, stickyColumnsCount, showGridLines, rightToLeft, sheetId }) {
    ta(e, {
        schema
    });
    const v = Us(e, {
        schema
    });
    const { data, mergedCells } = v;
    return Qs.replace("{data}", Bs(data, {
        schema,
        getHeaderStyle,
        getStyle,
        getSharedString,
        customFont,
        dateFormat
    })).replace("{views}", Ys({
        stickyRowsCount,
        stickyColumnsCount,
        showGridLines,
        rightToLeft
    })).replace("{columnsDescription}", Ms({
        schema,
        columns
    })).replace("{mergedCellsDescription}", Ks(mergedCells)).replace("{layout}", Vs({
        sheetId,
        orientation
    })).replace("{drawing}", Js({
        images
    }));
}
function ta(e, { schema }) {
    if (schema) {
        if (!Array.isArray(e)) {
            throw new TypeError("Expected an array of objects");
        }
    } else {
        if (!Array.isArray(e)) {
            throw new TypeError("Expected an array of arrays");
        }
        if (e.length > 0 && !Array.isArray(e[0])) {
            throw new TypeError("Expected an array of arrays");
        }
    }
}
function na() {
    const e = [];
    const r = {};
    return {
        getSharedStrings: function() {
            return e;
        },
        getSharedString: function(h) {
            let l = r[h];
            if (l === undefined) {
                l = String(e.length);
                r[h] = l;
                e.push(h);
            }
            return l;
        }
    };
}
const ra = /[\[\]\/\\:*?]+/;
function sa(e) {
    if (!e) {
        throw new Error("Sheet name can't be empty");
    }
    if (e.length > 31) {
        throw new Error(`Sheet name "${e}" can't be longer than 31 characters`);
    }
    if (ra.test(e)) {
        throw new Error(`Sheet name "${e}" contains illegal characters: []/\\:*?`);
    }
}
function ia({ data, sheetName, sheetNames, schema, columns, images, headerStyle, getHeaderStyle, fontFamily, fontSize, orientation, stickyRowsCount, stickyColumnsCount, showGridLines, rightToLeft, dateFormat }) {
    const y = na();
    const { getSharedStrings, getSharedString } = y;
    const A = ls({
        fontFamily,
        fontSize
    });
    const { getStyles, getStyle } = A;
    if (sheetNames && columns && !Array.isArray(columns[0])) {
        throw new Error('In a "write multiple sheets" scenario, `columns` parameter must be an array of `columns` for each sheet.');
    }
    if (!sheetNames) {
        sheetNames = [
            sheetName || "Sheet1"
        ];
        data = [
            data
        ];
        if (columns) {
            columns = [
                columns
            ];
        }
        if (schema) {
            schema = [
                schema
            ];
        }
        if (images) {
            images = [
                images
            ];
        }
    }
    if (headerStyle && !getHeaderStyle) {
        getHeaderStyle = function() {
            return headerStyle;
        };
    }
    for (const B of sheetNames){
        sa(B);
    }
    const O = [];
    let V = 0;
    for (const D of sheetNames){
        D;
        O.push(ea(data[V], {
            schema: schema && schema[V],
            columns: columns && columns[V],
            images: images && images[V],
            getHeaderStyle,
            getStyle,
            getSharedString,
            customFont: fontFamily || fontSize,
            dateFormat,
            orientation,
            stickyRowsCount,
            stickyColumnsCount,
            showGridLines,
            rightToLeft,
            sheetId: V + 1
        }));
        V++;
    }
    return {
        sheets: sheetNames.map((u, w)=>({
                id: w + 1,
                name: u,
                data: O[w],
                images: images && images[w]
            })),
        getSharedStrings,
        getStyles
    };
}
function ua(e, { fileName, ...rest } = {}) {
    return ha(e, rest).then((l)=>{
        if (fileName) {
            return $r.saveAs(l, fileName);
        }
        return l;
    });
}
function ha(e, { sheet, sheets, schema, columns, images, headerStyle, getHeaderStyle, fontFamily, fontSize, orientation, stickyRowsCount, stickyColumnsCount, showGridLines, rightToLeft, dateFormat }) {
    const y = new Rr;
    const k = ia({
        data: e,
        sheetName: sheet,
        sheetNames: sheets,
        schema,
        columns,
        images,
        headerStyle,
        getHeaderStyle,
        fontFamily,
        fontSize,
        orientation,
        stickyRowsCount,
        stickyColumnsCount,
        showGridLines,
        rightToLeft,
        dateFormat
    });
    const { sheets: sheets_1, getSharedStrings, getStyles } = k;
    y.file("_rels/.rels", Xr);
    y.file("[Content_Types].xml", Vr({
        sheets: sheets_1,
        images
    }));
    const M = y.folder("xl");
    M.file("_rels/workbook.xml.rels", qr({
        sheets: sheets_1
    }));
    M.file("workbook.xml", Gr({
        sheets: sheets_1,
        stickyRowsCount,
        stickyColumnsCount
    }));
    M.file("styles.xml", ds(getStyles()));
    M.file("sharedStrings.xml", os(getSharedStrings()));
    for (const B of sheets_1){
        const { id, data, images: images_1 } = B;
        M.file(`worksheets/sheet${id}.xml`, data);
        M.file(`worksheets/_rels/sheet${id}.xml.rels`, ss({
            id,
            images: images_1
        }));
        if (images_1) {
            M.file(`drawings/drawing${id}.xml`, es({
                images: images_1
            }));
            M.file(`drawings/_rels/drawing${id}.xml.rels`, rs({
                images: images_1,
                sheetId: id
            }));
            for (const w of images_1){
                M.file(`media/${In(w, {
                    sheetId: id,
                    sheetImages: images_1
                })}`, w.content);
            }
        }
    }
    return y.generateAsync({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        compression: "deflate"
    });
}
export { Rr, $r, ha, ua };
