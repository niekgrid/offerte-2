"use client";
import React, { useState } from "react";
import { jsPDF } from "jspdf";

const prices = {
  preProduction: 180,
  crew: { niek: 375, sven: 300 },
  gear: { fx6: 270, fx3: 110, audio: 55, gimbal: 55, lenses: 60, lightset: 75, spot600w: 90, drone: 60 },
  post: { montage: 390, storage: 75 },
  travel: 0.32,
};

const companyInfo = {
  name: "Grid Content",
  address: "Bijsterhuizen 2414, 6604 LL Wijchen",
  kvk: "75911353",
  btw: "NL003018858B51",
  iban: "NL71 KNAB 0405 8460 45",
};

export default function OfferteTool() {
  const [client, setClient] = useState("");
  const [project, setProject] = useState("");
  const [km, setKm] = useState(0);
  const [counts, setCounts] = useState({ pre: 0, niek: 0, sven: 0, fx6: 0, fx3: 0, audio: 0, gimbal: 0, lenses: 0, lightset: 0, spot600w: 0, drone: 0, montage: 0, storage: 0 });

  const handleChange = (key, value) => setCounts({ ...counts, [key]: Number(value) });

  const subtotal = {
    pre: counts.pre * prices.preProduction,
    crew: counts.niek * prices.crew.niek + counts.sven * prices.crew.sven,
    gear: counts.fx6 * prices.gear.fx6 + counts.fx3 * prices.gear.fx3 + counts.audio * prices.gear.audio + counts.gimbal * prices.gear.gimbal + counts.lenses * prices.gear.lenses + counts.lightset * prices.gear.lightset + counts.spot600w * prices.gear.spot600w + counts.drone * prices.gear.drone,
    post: counts.montage * prices.post.montage + counts.storage * prices.post.storage,
    travel: km * prices.travel,
  };

  const total = Object.values(subtotal).reduce((a, b) => a + b, 0);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(85, 0, 180);
    doc.rect(0, 0, 210, 20, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text("Grid Content - Offerte Videoproductie", 10, 12);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Klant: ${client}`, 20, 40);
    doc.text(`Project: ${project}`, 20, 48);

    let y = 60;
    Object.entries(subtotal).forEach(([key, val]) => {
      doc.text(`${key}: €${val.toFixed(2)}`, 20, y);
      y += 8;
    });

    y += 10;
    doc.setFontSize(14);
    doc.setTextColor(55, 0, 120);
    doc.text(`Totaal: €${total.toFixed(2)}`, 20, y);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`${companyInfo.name} | ${companyInfo.address}\nKvK: ${companyInfo.kvk} | BTW: ${companyInfo.btw}\nIBAN: ${companyInfo.iban}`, 20, 280);

    doc.save("offerte.pdf");
  };

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4">Offerte Generator</h1>
      <div className="grid gap-4">
        <input className="border p-2" placeholder="Klantnaam" value={client} onChange={(e) => setClient(e.target.value)} />
        <input className="border p-2" placeholder="Projectnaam" value={project} onChange={(e) => setProject(e.target.value)} />
        <input type="number" className="border p-2" placeholder="Kilometers" value={km} onChange={(e) => setKm(Number(e.target.value))} />
        <button className="bg-indigo-600 text-white p-2 rounded" onClick={exportPDF}>Exporteer als PDF</button>
      </div>
      <div className="mt-4 text-lg font-semibold">Totaal: €{total.toFixed(2)}</div>
    </div>
  );
}
