'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getCryptoMarket: { path: "/rest/crypto_market", method: "POST" },
};

/** 암호화폐 통합 시세·김치프리미엄 */
function getCryptoMarket(input, options) {
	return request(OPS.getCryptoMarket, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getCryptoMarket: bind(getCryptoMarket),
	};
}

module.exports = getCryptoMarket;
module.exports.default = getCryptoMarket;
Object.assign(module.exports, { getCryptoMarket, createClient, ApickError });
