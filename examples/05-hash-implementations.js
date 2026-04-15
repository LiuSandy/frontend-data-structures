/**
 * 哈希表完整实现 - 开放寻址法 & 链地址法 & 布隆过滤器
 * 
 * 本文件包含三种哈希表实现的完整代码：
 * 
 * 1. 开放寻址法（Open Addressing）
 *    - 线性探测（Linear Probing）
 *    - 二次探测（Quadratic Probing）
 *    - 双重哈希（Double Hashing）
 * 
 * 2. 链地址法（Separate Chaining）
 * 
 * 3. 布隆过滤器（Bloom Filter）
 * 
 * @author AI CEO
 * @date 2026-04-13
 */

// ============================================================
// 第一部分：工具函数
// ============================================================

/**
 * 计算基础哈希值
 * @param {*} key - 键
 * @param {number} size - 表大小
 * @returns {number} 哈希值
 */
function basicHash(key, size) {
    if (typeof key === 'string') {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash * 31 + key.charCodeAt(i)) % size;
        }
        return hash;
    }
    return key % size;
}

/**
 * 判断两个值是否相等
 * @param {*} a 
 * @param {*} b 
 * @returns {boolean}
 */
function equals(a, b) {
    if (a === b) return true;
    if (typeof a === 'object' && typeof b === 'object' && a !== null && b !== null) {
        const keysA = Object.keys(a);
        const keysB = Object.keys(b);
        if (keysA.length !== keysB.length) return false;
        return keysA.every(key => equals(a[key], b[key]));
    }
    return false;
}

// ============================================================
// 第二部分：开放寻址法（Open Addressing）
// ============================================================

/**
 * 开放寻址法基类
 * 
 * 核心思想：当发生哈希冲突时，通过探测（probing）寻找下一个可用的空槽
 * 
 * 优点：
 * - 不需要额外的指针域，内存效率高
 * - 缓存友好（数据紧凑）
 * 
 * 缺点：
 * - 删除操作复杂（需要标记墓碑）
 * - 探测序列会因冲突而延长
 * - 负载因子过高时性能急剧下降
 * 
 * @param {number} size - 初始容量
 */
class OpenAddressingBase {
    constructor(size = 16) {
        this.size = size;
        this.keys = new Array(size).fill(null);
        this.values = new Array(size).fill(null);
        this.count = 0;
        this.tombstones = new Array(size).fill(false); // 墓碑标记
    }

    /**
     * 获取探测序列（子类实现）
     * @param {number} hash - 原始哈希值
     * @param {number} i - 探测次数
     * @returns {number} 第i次探测的位置
     */
    probe(hash, i) {
        throw new Error('子类必须实现 probe 方法');
    }

    /**
     * 调整容量
     * 当负载因子 > 0.7 时自动扩容
     */
    resize() {
        const oldKeys = this.keys;
        const oldValues = this.values;
        const oldSize = this.size;

        this.size *= 2;
        this.keys = new Array(this.size).fill(null);
        this.values = new Array(this.size).fill(null);
        this.tombstones = new Array(this.size).fill(false);
        this.count = 0;

        // 重新插入所有元素
        for (let i = 0; i < oldSize; i++) {
            if (oldKeys[i] !== null && !this.tombstones[i]) {
                this.set(oldKeys[i], oldValues[i]);
            }
        }
    }

    /**
     * 设置键值对
     * @param {*} key - 键
     * @param {*} value - 值
     */
    set(key, value) {
        // 负载因子超过 0.7 时扩容
        if (this.count / this.size > 0.7) {
            this.resize();
        }

        const hash = basicHash(key, this.size);

        for (let i = 0; i < this.size; i++) {
            const index = this.probe(hash, i);

            // 找到空槽或墓碑位置
            if (this.keys[index] === null || this.tombstones[index]) {
                this.keys[index] = key;
                this.values[index] = value;
                this.tombstones[index] = false;
                this.count++;
                return;
            }

            // 键已存在，更新值
            if (equals(this.keys[index], key)) {
                this.values[index] = value;
                return;
            }
        }

        throw new Error('哈希表已满');
    }

    /**
     * 获取值
     * @param {*} key - 键
     * @returns {*} 值，不存在返回 undefined
     */
    get(key) {
        const hash = basicHash(key, this.size);

        for (let i = 0; i < this.size; i++) {
            const index = this.probe(hash, i);

            // 遇到空槽，说明键不存在
            if (this.keys[index] === null && !this.tombstones[index]) {
                return undefined;
            }

            // 找到键
            if (equals(this.keys[index], key) && !this.tombstones[index]) {
                return this.values[index];
            }
        }

        return undefined;
    }

    /**
     * 删除键值对（使用墓碑标记）
     * @param {*} key - 键
     * @returns {boolean} 是否删除成功
     */
    delete(key) {
        const hash = basicHash(key, this.size);

        for (let i = 0; i < this.size; i++) {
            const index = this.probe(hash, i);

            if (this.keys[index] === null && !this.tombstones[index]) {
                return false;
            }

            if (equals(this.keys[index], key) && !this.tombstones[index]) {
                this.keys[index] = null;
                this.values[index] = null;
                this.tombstones[index] = true; // 标记墓碑
                this.count--;
                return true;
            }
        }

        return false;
    }

    /**
     * 检查键是否存在
     * @param {*} key - 键
     * @returns {boolean}
     */
    has(key) {
        return this.get(key) !== undefined;
    }

    /**
     * 获取当前元素数量
     * @returns {number}
     */
    getCount() {
        return this.count;
    }

    /**
     * 获取负载因子
     * @returns {number}
     */
    getLoadFactor() {
        return this.count / this.size;
    }
}

// ============================================================
// 2.1 线性探测（Linear Probing）
// ============================================================

/**
 * 线性探测法
 * 
 * 探测序列：h(k, i) = (h(k) + i) mod m, i = 0, 1, 2, ...
 * 
 * 优点：
 * - 实现简单
 * - 探测序列连续，缓存命中率高
 * 
 * 缺点：
 * - 容易产生一次聚集（Primary Clustering）
 * - 冲突元素形成长链，导致探测次数增加
 * 
 * @example
 * const map = new LinearProbingHashMap();
 * map.set('name', 'Alice');
 * map.get('name'); // 'Alice'
 */
class LinearProbingHashMap extends OpenAddressingBase {
    /**
     * 线性探测
     * @param {number} hash - 原始哈希值
     * @param {number} i - 探测次数
     * @returns {number} 探测位置
     */
    probe(hash, i) {
        return (hash + i) % this.size;
    }
}

// ============================================================
// 2.2 二次探测（Quadratic Probing）
// ============================================================

/**
 * 二次探测法
 * 
 * 探测序列：h(k, i) = (h(k) + c₁*i + c₂*i²) mod m
 * 常用 c₁ = c₂ = 1/2
 * 
 * 优点：
 * - 避免了线性探测的一次聚集问题
 * - 探测序列更分散
 * 
 * 缺点：
 * - 仍可能产生二次聚集（Secondary Clustering）
 * - 表大小必须为质数，且容量有限制
 * 
 * @example
 * const map = new QuadraticProbingHashMap();
 * map.set('name', 'Bob');
 * map.get('name'); // 'Bob'
 */
class QuadraticProbingHashMap extends OpenAddressingBase {
    constructor(size = 16) {
        super(size);
        this.c1 = 0.5;
        this.c2 = 0.5;
    }

    /**
     * 二次探测
     * @param {number} hash - 原始哈希值
     * @param {number} i - 探测次数
     * @returns {number} 探测位置
     */
    probe(hash, i) {
        return (hash + this.c1 * i + this.c2 * i * i) % this.size;
    }
}

// ============================================================
// 2.3 双重哈希（Double Hashing）
// ============================================================

/**
 * 双重哈希法
 * 
 * 探测序列：h(k, i) = (h₁(k) + i * h₂(k)) mod m
 * 
 * 优点：
 * - 使用两个哈希函数，聚集问题最少
 * - 探测序列与键值相关，分布更均匀
 * 
 * 缺点：
 * - 需要计算两个哈希函数，开销稍大
 * - h₂(k) 不能为 0
 * 
 * @example
 * const map = new DoubleHashingHashMap();
 * map.set('name', 'Charlie');
 * map.get('name'); // 'Charlie'
 */
class DoubleHashingHashMap extends OpenAddressingBase {
    constructor(size = 16) {
        super(size);
    }

    /**
     * 计算第二个哈希值
     * @param {*} key - 键
     * @returns {number} 第二个哈希值（确保非零）
     */
    hash2(key) {
        if (typeof key === 'string') {
            let hash = 0;
            for (let i = 0; i < key.length; i++) {
                hash = (hash * 37 + key.charCodeAt(i)) % this.size;
            }
            return hash || 1; // 确保不为 0
        }
        return (key % (this.size - 1)) || 1;
    }

    /**
     * 双重哈希探测
     * @param {number} hash - 原始哈希值
     * @param {number} i - 探测次数
     * @returns {number} 探测位置
     */
    probe(hash, i) {
        return (hash + i * this.hash2(hash)) % this.size;
    }
}

// ============================================================
// 第三部分：链地址法（Separate Chaining）
// ============================================================

/**
 * 链表节点
 */
class ListNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}

/**
 * 链地址法（Separate Chaining）
 * 
 * 核心思想：将所有哈希值相同的元素存储在同一个链表中
 * 
 * 优点：
 * - 删除操作简单，直接链表操作
 * - 负载因子可以大于 1，适合大规模数据
 * - 探测时间与冲突数量线性相关
 * 
 * 缺点：
 * - 需要额外的指针域，内存开销较大
 * - 链表过长时，查找退化为 O(n)
 * - 缓存不友好（节点分散在堆中）
 * 
 * @example
 * const map = new ChainingHashMap();
 * map.set('apple', 1);
 * map.get('apple'); // 1
 */
class ChainingHashMap {
    constructor(size = 16) {
        this.size = size;
        this.buckets = new Array(size).fill(null); // 链表头数组
        this.count = 0;
    }

    /**
     * 计算哈希值
     * @param {*} key - 键
     * @returns {number} 哈希值
     */
    hash(key) {
        return basicHash(key, this.size);
    }

    /**
     * 调整容量
     * 当平均链表长度 > 8 时扩容
     */
    resize() {
        const oldBuckets = this.buckets;
        const oldSize = this.size;

        this.size *= 2;
        this.buckets = new Array(this.size).fill(null);
        this.count = 0;

        for (let i = 0; i < oldSize; i++) {
            let node = oldBuckets[i];
            while (node) {
                this.set(node.key, node.value);
                node = node.next;
            }
        }
    }

    /**
     * 设置键值对
     * @param {*} key - 键
     * @param {*} value - 值
     */
    set(key, value) {
        // 负载因子超过 1 时扩容（平均每个槽一个元素）
        if (this.count / this.size > 1) {
            this.resize();
        }

        const index = this.hash(key);
        let node = this.buckets[index];

        // 遍历链表，查找或创建节点
        while (node) {
            if (equals(node.key, key)) {
                node.value = value;
                return;
            }
            node = node.next;
        }

        // 头插法插入新节点
        const newNode = new ListNode(key, value);
        newNode.next = this.buckets[index];
        this.buckets[index] = newNode;
        this.count++;
    }

    /**
     * 获取值
     * @param {*} key - 键
     * @returns {*} 值
     */
    get(key) {
        const index = this.hash(key);
        let node = this.buckets[index];

        while (node) {
            if (equals(node.key, key)) {
                return node.value;
            }
            node = node.next;
        }

        return undefined;
    }

    /**
     * 删除键值对
     * @param {*} key - 键
     * @returns {boolean} 是否删除成功
     */
    delete(key) {
        const index = this.hash(key);
        let node = this.buckets[index];
        let prev = null;

        while (node) {
            if (equals(node.key, key)) {
                if (prev) {
                    prev.next = node.next;
                } else {
                    this.buckets[index] = node.next;
                }
                this.count--;
                return true;
            }
            prev = node;
            node = node.next;
        }

        return false;
    }

    /**
     * 检查键是否存在
     * @param {*} key - 键
     * @returns {boolean}
     */
    has(key) {
        return this.get(key) !== undefined;
    }

    /**
     * 获取元素数量
     * @returns {number}
     */
    getCount() {
        return this.count;
    }

    /**
     * 获取负载因子
     * @returns {number}
     */
    getLoadFactor() {
        return this.count / this.size;
    }

    /**
     * 获取所有键（遍历所有链表）
     * @returns {Array}
     */
    keys() {
        const result = [];
        for (let i = 0; i < this.size; i++) {
            let node = this.buckets[i];
            while (node) {
                result.push(node.key);
                node = node.next;
            }
        }
        return result;
    }

    /**
     * 获取所有值
     * @returns {Array}
     */
    values() {
        const result = [];
        for (let i = 0; i < this.size; i++) {
            let node = this.buckets[i];
            while (node) {
                result.push(node.value);
                node = node.next;
            }
        }
        return result;
    }

    /**
     * 获取键值对
     * @returns {Array} [[key, value], ...]
     */
    entries() {
        const result = [];
        for (let i = 0; i < this.size; i++) {
            let node = this.buckets[i];
            while (node) {
                result.push([node.key, node.value]);
                node = node.next;
            }
        }
        return result;
    }
}

// ============================================================
// 第四部分：布隆过滤器（Bloom Filter）
// ============================================================

/**
 * MurmurHash3 实现
 * 用于生成高质量的哈希值
 */
class MurmurHash3 {
    /**
     * 计算32位哈希值
     * @param {string} key - 输入字符串
     * @param {number} seed - 随机种子
     * @returns {number} 哈希值
     */
    static hash(key, seed = 0) {
        const c1 = 0xcc9e2d51;
        const c2 = 0x1b873593;
        const r1 = 15;
        const r2 = 13;
        const m = 5;
        const n = 0xe6546b64;

        let h = seed;
        const length = key.length;
        const nblocks = Math.floor(length / 4);

        // 处理每个4字节块
        for (let i = 0; i < nblocks; i++) {
            let k = (key.charCodeAt(i * 4) & 0xff) |
                   ((key.charCodeAt(i * 4 + 1) & 0xff) << 8) |
                   ((key.charCodeAt(i * 4 + 2) & 0xff) << 16) |
                   ((key.charCodeAt(i * 4 + 3) & 0xff) << 24);

            k = Math.imul(k, c1);
            k = (k << r1) | (k >>> (32 - r1));
            k = Math.imul(k, c2);

            h ^= k;
            h = (h << r2) | (h >>> (32 - r2));
            h = Math.imul(h, m) + n;
        }

        // 处理尾部字节
        const tail = nblocks * 4;
        let k1 = 0;

        switch (length & 3) {
            case 3:
                k1 ^= (key.charCodeAt(tail + 2) & 0xff) << 16;
            case 2:
                k1 ^= (key.charCodeAt(tail + 1) & 0xff) << 8;
            case 1:
                k1 ^= (key.charCodeAt(tail) & 0xff);
                k1 = Math.imul(k1, c1);
                k1 = (k1 << r1) | (k1 >>> (32 - r1));
                k1 = Math.imul(k1, c2);
                h ^= k1;
        }

        // 最终混合
        h ^= length;
        h ^= (h >>> 16);
        h = Math.imul(h, 0x85ebca6b);
        h ^= (h >>> 13);
        h = Math.imul(h, 0xc2b2ae35);
        h ^= (h >>> 16);

        return h >>> 0; // 返回无符号32位整数
    }
}

/**
 * 布隆过滤器
 * 
 * 核心思想：使用多个哈希函数，将元素映射到.bit数组中
 * 
 * 优点：
 * - 空间效率极高（相比普通集合）
 * - 查询效率 O(k)，k = 哈希函数数量
 * - 不存储原始数据，保护隐私
 * 
 * 缺点：
 * - 有误报率（False Positive）：可能将不存在判定为存在
 * - 无法删除元素（支持计数器的变体可以，但空间翻倍）
 * - 无法获取元素，只能判断可能存在
 * 
 * 适用场景：
 * - 缓存穿透防护（Redis + MySQL 中间层）
 * - 黑名单、垃圾邮件过滤
 * - URL 去重
 * - 拼写检查
 * 
 * @example
 * const bloom = new BloomFilter(100000, 0.01);
 * bloom.add('apple');
 * bloom.has('apple'); // true
 * bloom.has('banana'); // false（可能误报为true）
 */
class BloomFilter {
    /**
     * 创建布隆过滤器
     * @param {number} expectedItems - 期望存储的元素数量
     * @param {number} falsePositiveRate - 可接受的误报率（0-1）
     */
    constructor(expectedItems = 100000, falsePositiveRate = 0.01) {
        // 计算最优参数
        // m = -n * ln(p) / (ln(2)^2)
        // k = (m / n) * ln(2)
        this.expectedItems = expectedItems;
        this.falsePositiveRate = falsePositiveRate;

        // 计算位数组大小
        const ln2 = Math.log(2);
        const ln2Squared = ln2 * ln2;
        this.bitSize = Math.ceil(-(expectedItems * Math.log(falsePositiveRate)) / ln2Squared);
        this.bitArray = new Uint8Array(Math.ceil(this.bitSize / 8));

        // 计算哈希函数数量
        this.hashCount = Math.ceil((this.bitSize / expectedItems) * ln2);

        // 确定要使用的哈希函数数量（限制在合理范围）
        this.hashCount = Math.max(3, Math.min(this.hashCount, 20));
    }

    /**
     * 添加一个元素
     * @param {string} item - 要添加的元素
     */
    add(item) {
        for (let i = 0; i < this.hashCount; i++) {
            const hash = this._hash(item, i);
            const index = hash % this.bitSize;
            this.bitArray[Math.floor(index / 8)] |= (1 << (index % 8));
        }
    }

    /**
     * 检查元素是否存在
     * @param {string} item - 要检查的元素
     * @returns {boolean} true=可能存在，false=一定不存在
     */
    has(item) {
        for (let i = 0; i < this.hashCount; i++) {
            const hash = this._hash(item, i);
            const index = hash % this.bitSize;
            if (!(this.bitArray[Math.floor(index / 8)] & (1 << (index % 8)))) {
                return false;
            }
        }
        return true;
    }

    /**
     * 生成多个哈希值
     * 使用双重哈希技术：h(i) = h1 + i * h2
     * @param {string} item - 元素
     * @param {number} seed - 种子
     * @returns {number} 哈希值
     * @private
     */
    _hash(item, seed) {
        const h1 = MurmurHash3.hash(item, seed * 0xabcd1234);
        const h2 = MurmurHash3.hash(item, seed * 0x1234abcd + 1);
        return (h1 + seed * h2) % this.bitSize;
    }

    /**
     * 获取误报率（实际值）
     * @returns {number}
     */
    getFalsePositiveRate() {
        // 理论误报率 = (1 - e^(-kn/m))^k
        const exponent = Math.exp(-this.hashCount * this.expectedItems / this.bitSize);
        return Math.pow(1 - exponent, this.hashCount);
    }

    /**
     * 清空过滤器
     */
    clear() {
        this.bitArray.fill(0);
    }

    /**
     * 获取内存使用（字节）
     * @returns {number}
     */
    getMemoryUsage() {
        return this.bitArray.byteLength;
    }

    /**
     * 打印过滤器信息
     */
    info() {
        console.log('=== 布隆过滤器信息 ===');
        console.log(`期望元素数: ${this.expectedItems}`);
        console.log(`位数组大小: ${this.bitSize} bits (${(this.bitSize / 8).toFixed(2)} bytes)`);
        console.log(`哈希函数数量: ${this.hashCount}`);
        console.log(`理论误报率: ${this.falsePositiveRate * 100}%`);
        console.log(`实际误报率: ${(this.getFalsePositiveRate() * 100).toFixed(4)}%`);
        console.log(`内存使用: ${(this.getMemoryUsage() / 1024).toFixed(2)} KB`);
    }
}

// ============================================================
// 第五部分：测试代码
// ============================================================

/**
 * 运行所有测试
 */
function runTests() {
    console.log('=== 开放寻址法测试 ===\n');

    // 线性探测
    console.log('--- 线性探测 ---');
    const linearMap = new LinearProbingHashMap();
    linearMap.set('name', 'Alice');
    linearMap.set('age', 25);
    linearMap.set('city', 'Beijing');
    console.log('name:', linearMap.get('name'));
    console.log('has city:', linearMap.has('city'));
    console.log('load factor:', linearMap.getLoadFactor().toFixed(3));
    linearMap.delete('age');
    console.log('after delete age:', linearMap.get('age'));

    // 二次探测
    console.log('\n--- 二次探测 ---');
    const quadMap = new QuadraticProbingHashMap();
    quadMap.set('x', 10);
    quadMap.set('y', 20);
    console.log('x:', quadMap.get('x'));

    // 双重哈希
    console.log('\n--- 双重哈希 ---');
    const doubleMap = new DoubleHashingHashMap();
    doubleMap.set('key1', 100);
    doubleMap.set('key2', 200);
    console.log('key1:', doubleMap.get('key1'));

    // 链地址法
    console.log('\n=== 链地址法测试 ===\n');
    const chainMap = new ChainingHashMap();
    chainMap.set('apple', 1);
    chainMap.set('banana', 2);
    chainMap.set('cherry', 3);
    chainMap.set('date', 4);
    console.log('apple:', chainMap.get('apple'));
    console.log('all keys:', chainMap.keys());
    console.log('load factor:', chainMap.getLoadFactor().toFixed(3));

    // 布隆过滤器
    console.log('\n=== 布隆过滤器测试 ===\n');
    const bloom = new BloomFilter(10000, 0.01);
    bloom.info();

    // 测试添加和查询
    const words = ['apple', 'banana', 'cherry', 'date', 'elderberry'];
    words.forEach(word => bloom.add(word));

    console.log('\n查询测试:');
    console.log('apple exists:', bloom.has('apple'));
    console.log('grape exists:', bloom.has('grape'));

    // 误报率测试
    let falsePositives = 0;
    const testWords = Array.from({ length: 10000 }, (_, i) => `word${i}`);
    testWords.forEach(word => {
        if (bloom.has(word)) {
            if (!words.includes(word)) {
                falsePositives++;
            }
        }
    });

    console.log(`\n误报统计: ${falsePositives} / 10000 (实际)`);
    console.log(`理论误报: ${(bloom.getFalsePositiveRate() * 100).toFixed(4)}%`);
}

// 运行测试
runTests();

// 导出类（供外部使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // 开放寻址法
        LinearProbingHashMap,
        QuadraticProbingHashMap,
        DoubleHashingHashMap,
        // 链地址法
        ChainingHashMap,
        // 布隆过滤器
        BloomFilter,
        MurmurHash3,
        // 工具函数
        basicHash,
        equals,
    };
}
