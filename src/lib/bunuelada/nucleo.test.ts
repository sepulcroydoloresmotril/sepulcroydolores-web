// @ts-nocheck: se ejecuta con el corredor de pruebas de Node, fuera de Astro.
import { test } from "node:test";
import assert from "node:assert/strict";
import { aCSV, desglose, euros, jornadaDe, leerImporte, lineasDe, resumir, totalDe, ventaValida } from "./nucleo.ts";

const venta = (pedido, extra = {}) => {
	const lineas = lineasDe(pedido);
	const total = totalDe(lineas);
	const entregado = extra.entregado ?? total;
	return { id: crypto.randomUUID(), dispositivo: "d1", puesto: "Puesto 1", creada: Date.UTC(2027, 0, 2, 17, 10), lineas, total, pago: "efectivo", entregado, cambio: entregado - total - (extra.bote ?? 0), bote: 0, anulada: false, ...extra };
};

test("precios y total del pedido", () => {
	assert.equal(totalDe(lineasDe({ "bunuelo-1": 1, "bunuelo-6": 1, chocolate: 1, cafe: 1, batido: 1, agua: 1, refresco: 1 })), 1350);
});

test("lee importes escritos a mano", () => {
	assert.equal(leerImporte("12,5"), 1250);
	assert.equal(leerImporte("12.50"), 1250);
	assert.equal(leerImporte("0,05"), 5);
	assert.equal(leerImporte("20,"), 2000);
	for (const malo of ["", ",", "-5", "1,234", "abc", "1.000,00"]) assert.equal(leerImporte(malo), null, malo);
});

test("desglosa el cambio", () => {
	assert.deepEqual(desglose(1250), [{ valor: 1000, n: 1 }, { valor: 200, n: 1 }, { valor: 50, n: 1 }]);
	assert.deepEqual(desglose(0), []);
});

test("rechaza ventas que no cuadran", () => {
	const buena = venta({ "bunuelo-6": 1 }, { entregado: 2000 });
	assert.equal(buena.cambio, 1500);
	assert.ok(ventaValida(buena));
	assert.ok(!ventaValida({ ...buena, total: 400 }));
	assert.ok(!ventaValida({ ...buena, cambio: 1400 }));
	assert.ok(!ventaValida({ ...buena, entregado: 100, cambio: -400 }));
	assert.ok(!ventaValida({ ...buena, pago: "tarjeta" }));
	assert.ok(!ventaValida({ ...buena, lineas: [] }));
	assert.ok(!ventaValida(null));
});

test("la jornada usa la hora de Motril, no la UTC", () => {
	assert.equal(jornadaDe(Date.UTC(2027, 0, 1, 23, 30)), "2027-01-02");
});

test("liquidación: índices, anuladas y arqueo", () => {
	const r = resumir(
		[
			venta({ "bunuelo-6": 2, chocolate: 2 }, { entregado: 2000 }), // 13,00
			venta({ "bunuelo-1": 3 }, { pago: "tarjeta", puesto: "Puesto 2", creada: Date.UTC(2027, 0, 2, 18, 5) }), // 3,00
			venta({ refresco: 5 }, { anulada: true }),
		],
		[{ id: "g", concepto: "Aceite", importe: 400, creado: 1 }],
		{ fondo: 5000, contado: 5850 },
	);
	assert.equal(r.total, 1600);
	assert.equal(r.tickets, 2);
	assert.equal(r.anuladas, 1);
	assert.equal(r.ticketMedio, 800);
	assert.equal(r.bunuelos, 15);
	assert.equal(r.bebidas, 2);
	assert.equal(r.conAmbos, 0.5);
	assert.equal(r.articulosPorTicket, 3.5);
	assert.equal(r.efectivo, 1300);
	assert.equal(r.tarjeta, 300);
	assert.equal(r.neto, 1200);
	assert.equal(r.esperado, 5900);
	assert.equal(r.diferencia, -50);
	assert.equal(r.horaPunta.clave, "18");
	assert.deepEqual(r.porPuesto.map((p) => p.importe), [1300, 300]);
	assert.equal(resumir([], [], { fondo: 0, contado: null }).diferencia, null);
});

test("el bote va aparte de las ventas, pero cuenta en la caja", () => {
	const efectivo = venta({ "bunuelo-6": 1 }, { entregado: 1000, bote: 200 });
	const tarjeta = venta({ cafe: 1 }, { pago: "tarjeta", entregado: 200, bote: 50 });
	assert.equal(efectivo.cambio, 300);
	assert.ok(ventaValida(efectivo) && ventaValida(tarjeta));
	assert.ok(!ventaValida({ ...efectivo, bote: 300 }));
	assert.ok(!ventaValida({ ...efectivo, bote: -100, cambio: 600 }));
	assert.ok(!ventaValida({ ...tarjeta, entregado: 300, cambio: 100 }));
	const anulada = venta({ agua: 1 }, { entregado: 200, bote: 100, anulada: true });
	const r = resumir([efectivo, tarjeta, anulada], [{ id: "g", concepto: "Harina", importe: 100, creado: 1 }], { fondo: 1000, contado: 1600 });
	assert.deepEqual([r.total, r.ticketMedio, r.bote, r.boteEfectivo, r.boteTarjeta], [650, 325, 250, 200, 50]);
	assert.deepEqual([r.esperado, r.diferencia, r.neto], [1600, 0, 800]);
});

test("cierre de datáfonos", () => {
	const ventas = [venta({ "bunuelo-6": 1 }), venta({ cafe: 2 }, { pago: "tarjeta", entregado: 350, bote: 50 })];
	const con = (contado, ...totales) => resumir(ventas, [], { fondo: 0, contado }, totales.map((importe, i) => ({ id: `${i}`, concepto: "Datáfono", importe, creado: 1 })));
	assert.equal(con(500).diferenciaTarjeta, null);
	assert.equal(con(500, 350).diferenciaTarjeta, null, "falta el segundo datáfono");
	assert.deepEqual([con(500, 200, 150).esperadoTarjeta, con(500, 200, 150).diferenciaTarjeta, con(500, 200, 150).pagoCruzado], [350, 0, false]);
	assert.deepEqual([con(0, 850, 0).diferenciaTarjeta, con(0, 850, 0).pagoCruzado], [500, true]);
	assert.equal(con(400, 850, 0).pagoCruzado, false);
	assert.equal(con(null, 850, 0).pagoCruzado, false);
	assert.equal(resumir([ventas[0]], [], { fondo: 0, contado: 500 }).diferenciaTarjeta, 0);
});

test("CSV sin fórmulas y con coma decimal", () => {
	const csv = aCSV([venta({ cafe: 1 }, { puesto: '=1+1;"x"' })]);
	assert.match(csv, /"'=1\+1;""x"""/);
	assert.match(csv, /;1,50;/);
	assert.equal(euros(150), "1,50 €");
});
