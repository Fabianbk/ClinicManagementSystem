"use client";

import { useState } from "react";
import Link from "next/link";
import type { RecordTreatmentResponseDTO } from "@/lib/types";
import { Badge, PaymentStatusBadge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  HeartHandshake,
  Pill,
  Sparkles,
  Receipt,
  Printer,
  Star,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { formatDoctorDisplayName } from "@/lib/utils";

interface PatientTreatmentListClientProps {
  treatments: RecordTreatmentResponseDTO[];
}

export function PatientTreatmentListClient({
  treatments,
}: PatientTreatmentListClientProps) {
  // First (latest) treatment is expanded by default; previous visits are collapsed
  const [expandedIds, setExpandedIds] = useState<Set<number>>(() => {
    const initial = new Set<number>();
    if (treatments.length > 0 && treatments[0].recordTreatmentId) {
      initial.add(treatments[0].recordTreatmentId);
    }
    return initial;
  });

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    setExpandedIds(new Set(treatments.map((t) => t.recordTreatmentId)));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const isAllExpanded = expandedIds.size === treatments.length && treatments.length > 0;
  const isAllCollapsed = expandedIds.size === 0;

  return (
    <div className="space-y-4">
      {/* List Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-card border border-clinic-line shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-clinic-ink">
            ประวัติการตรวจรักษาทั้งหมด
          </span>
          <Badge variant="outline" className="text-xs font-mono font-bold bg-clinic-bg text-clinic-primary-deep">
            {treatments.length} ครั้ง
          </Badge>
          <span className="text-[11px] text-clinic-ink-soft hidden sm:inline">
            (ครั้งล่าสุดเปิดแสดงรายละเอียดอัตโนมัติ)
          </span>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={expandAll}
            disabled={isAllExpanded}
            className="h-7 text-xs text-clinic-ink-soft hover:text-clinic-primary gap-1 px-2.5"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>ขยายทั้งหมด</span>
          </Button>

          <span className="text-clinic-line-dark">|</span>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={collapseAll}
            disabled={isAllCollapsed}
            className="h-7 text-xs text-clinic-ink-soft hover:text-clinic-primary gap-1 px-2.5"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>ย่อทั้งหมด</span>
          </Button>
        </div>
      </div>

      {/* Treatments Cards */}
      <div className="space-y-4">
        {treatments.map((treatment, index) => {
          const isLatest = index === 0;
          const isExpanded = expandedIds.has(treatment.recordTreatmentId);
          const visitDate = new Date(treatment.recordDate);
          const medicines = treatment.recordTreatmentMedicines || [];
          const receipt = treatment.receipt;
          const additionalItems = receipt?.additionalItems || [];
          const additionalItemsTotal = additionalItems.reduce(
            (sum, item) => sum + (item.amount || 0),
            0
          );

          return (
            <Card
              key={treatment.recordTreatmentId}
              className={`transition-all overflow-hidden border ${
                isExpanded
                  ? "border-clinic-primary/40 shadow-sm"
                  : "border-clinic-line hover:border-clinic-primary/30 hover:shadow-2xs"
              }`}
            >
              {/* Treatment Header */}
              <div
                onClick={() => toggleExpand(treatment.recordTreatmentId)}
                className="w-full text-left p-4 sm:p-5 bg-clinic-bg/40 hover:bg-clinic-bg/70 transition-colors cursor-pointer border-b border-clinic-line select-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleExpand(treatment.recordTreatmentId);
                  }
                }}
                aria-expanded={isExpanded}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="outline"
                        className={`text-xs font-medium ${
                          isLatest
                            ? "bg-clinic-primary text-white border-clinic-primary font-bold"
                            : "bg-clinic-primary/10 text-clinic-primary border-clinic-primary/30"
                        }`}
                      >
                        {isLatest ? "⭐ การตรวจรักษาล่าสุด" : `การรักษา #${treatment.recordTreatmentId}`}
                      </Badge>
                      {receipt && <PaymentStatusBadge status={receipt.paymentStatus} />}
                      {medicines.length > 0 && (
                        <span className="text-[11px] font-medium text-clinic-ink-soft bg-white px-2 py-0.5 rounded-full border border-clinic-line">
                          💊 ยาสมุนไพร {medicines.length} รายการ
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-base text-clinic-primary-deep flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-clinic-primary shrink-0" />
                      <span>
                        {visitDate.toLocaleDateString("th-TH", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </h3>
                  </div>

                  {/* Doctor & Expand Toggle Button */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <div className="text-left sm:text-right text-xs">
                      <p className="text-clinic-ink-soft text-[11px]">แพทย์ผู้ตรวจรักษา:</p>
                      <p className="font-bold text-xs sm:text-sm text-clinic-primary-deep mt-0.5">
                        {formatDoctorDisplayName(treatment.doctorFullname)}
                      </p>
                      {receipt?.totalPrice !== undefined && receipt?.totalPrice !== null && (
                        <p className="text-xs text-clinic-ink font-mono mt-0.5">
                          ยอดเงิน: <strong className="text-clinic-primary font-bold">฿{receipt.totalPrice.toLocaleString()}</strong>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 pl-2 border-l border-clinic-line text-xs font-semibold text-clinic-primary">
                      <span className="hidden md:inline">
                        {isExpanded ? "ย่อข้อมูล" : "ดูรายละเอียด"}
                      </span>
                      <div className="w-7 h-7 rounded-control bg-white border border-clinic-line flex items-center justify-center text-clinic-primary shadow-2xs">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Collapsed Preview Snippet (when collapsed) */}
                {!isExpanded && treatment.symptoms && (
                  <p className="text-xs text-clinic-ink-soft mt-2 pt-2 border-t border-clinic-line/60 line-clamp-1">
                    <span className="font-semibold text-clinic-ink">อาการสำคัญ: </span>
                    {treatment.symptoms}
                  </p>
                )}
              </div>

              {/* Expanded Detailed Content */}
              {isExpanded && (
                <CardContent className="p-5 sm:p-6 space-y-5 animate-in fade-in-50 duration-200">
                  {/* Section 1: Doctor's Advice & Suggestions */}
                  <div className="p-4 rounded-control bg-emerald-50/50 border border-emerald-200/70 space-y-2">
                    <h4 className="font-bold text-xs text-emerald-900 flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>คำแนะนำและการปฏิบัติตัวจากแพทย์ (Doctor&apos;s Advice & Suggestions)</span>
                    </h4>
                    <p className="text-xs text-emerald-950 leading-relaxed pl-6">
                      {treatment.suggestions || "ไม่มีคำแนะนำเพิ่มเติมพิเศษ กรุณาปฏิบัติตามวิธีใช้ยาอย่างเคร่งครัด"}
                    </p>
                    {treatment.followup && (
                      <div className="pt-2 pl-6 text-xs text-emerald-900 font-medium flex items-center gap-1.5 border-t border-emerald-200/50">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>การติดตามอาการ: {treatment.followup}</span>
                      </div>
                    )}
                  </div>

                  {/* Section 2: Prescribed Herbal Medicines Table */}
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-xs text-clinic-primary-deep flex items-center gap-2">
                      <Pill className="w-4 h-4 text-clinic-terracotta shrink-0" />
                      <span>รายการยาสมุนไพรและวิธีรับประทาน (Prescribed Medicines & Instructions)</span>
                    </h4>

                    {medicines.length > 0 ? (
                      <div className="overflow-x-auto border border-clinic-line rounded-control shadow-2xs">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-clinic-bg/80 text-clinic-ink-soft uppercase text-[10px] tracking-wider border-b border-clinic-line">
                            <tr>
                              <th className="px-3.5 py-2.5 text-center w-12">ลำดับ</th>
                              <th className="px-3.5 py-2.5">รายการยา</th>
                              <th className="px-3.5 py-2.5">วิธีรับประทาน / คำแนะนำ</th>
                              <th className="px-3.5 py-2.5 text-center">จำนวน</th>
                              <th className="px-3.5 py-2.5 text-right">ราคา/หน่วย</th>
                              <th className="px-3.5 py-2.5 text-right">รวม (บาท)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-clinic-line bg-white">
                            {medicines.map((m, idx) => (
                              <tr key={m.recordTreatmentMedicineId} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-3.5 py-2.5 text-clinic-ink-soft font-mono text-center">
                                  {idx + 1}
                                </td>
                                <td className="px-3.5 py-2.5 font-bold text-clinic-ink">
                                  {m.medicineName}
                                </td>
                                <td className="px-3.5 py-2.5 text-clinic-ink-soft leading-relaxed max-w-xs">
                                  {m.note ? (
                                    <span className="text-clinic-ink font-medium">{m.note}</span>
                                  ) : (
                                    <span className="italic text-clinic-ink-muted">รับประทานตามที่แพทย์แนะนำ</span>
                                  )}
                                </td>
                                <td className="px-3.5 py-2.5 text-center font-mono font-semibold text-clinic-ink">
                                  {m.quantity} {m.unitType ? <span className="text-[11px] font-normal text-clinic-ink-soft">{m.unitType}</span> : ""}
                                </td>
                                <td className="px-3.5 py-2.5 text-right font-mono text-clinic-ink-soft">
                                  ฿{(m.priceAtTime ?? 0).toLocaleString()}
                                </td>
                                <td className="px-3.5 py-2.5 text-right font-mono font-bold text-clinic-primary">
                                  ฿{(m.subTotal ?? 0).toLocaleString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-xs text-clinic-ink-soft italic p-3 bg-clinic-bg/40 border border-clinic-line rounded-control text-center">
                        ไม่มีรายการจ่ายยาสมุนไพรสำหรับการรักษานี้
                      </p>
                    )}
                  </div>

                  {/* Section 3: Additional Services & Procedures */}
                  {additionalItems.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="font-bold text-xs text-clinic-primary-deep flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-clinic-primary shrink-0" />
                        <span>รายการบริการและการรักษาเพิ่มเติม (Additional Services & Treatments)</span>
                      </h4>

                      <div className="overflow-x-auto border border-clinic-line rounded-control shadow-2xs">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-clinic-bg/80 text-clinic-ink-soft uppercase text-[10px] tracking-wider border-b border-clinic-line">
                            <tr>
                              <th className="px-3.5 py-2.5 text-center w-12">ลำดับ</th>
                              <th className="px-3.5 py-2.5">รายการบริการ / การรักษา</th>
                              <th className="px-3.5 py-2.5 text-center">จำนวน</th>
                              <th className="px-3.5 py-2.5 text-right">จำนวนเงิน (บาท)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-clinic-line bg-white">
                            {additionalItems.map((item, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-3.5 py-2.5 text-clinic-ink-soft font-mono text-center">
                                  {idx + 1}
                                </td>
                                <td className="px-3.5 py-2.5 font-bold text-clinic-ink">
                                  {item.itemName}
                                </td>
                                <td className="px-3.5 py-2.5 text-center text-clinic-ink-soft">
                                  1 รายการ
                                </td>
                                <td className="px-3.5 py-2.5 text-right font-mono font-bold text-clinic-primary">
                                  ฿{(item.amount ?? 0).toLocaleString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Section 4: Receipt Status, Fee Summary & Receipt Document Link */}
                  <div className="pt-3 border-t border-clinic-line">
                    {receipt ? (
                      <div className="p-4 rounded-control bg-slate-50/70 border border-clinic-line space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Receipt className="w-4 h-4 text-clinic-primary shrink-0" />
                            <span className="font-bold text-xs text-clinic-ink">
                              เอกสารใบเสร็จรับเงิน
                            </span>
                            <PaymentStatusBadge status={receipt.paymentStatus} />
                            {receipt.paymentMethod && (
                              <span className="text-[11px] text-clinic-ink-soft">
                                ({receipt.paymentMethod === "CASH" ? "ชำระด้วยเงินสด" : receipt.paymentMethod === "TRANSFER" ? "ชำระด้วยการโอนเงิน" : receipt.paymentMethod})
                              </span>
                            )}
                          </div>

                          {/* Link to Receipt / Treatment Order Document */}
                          <a
                            href={`/print/treatment-order/${treatment.recordTreatmentId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control bg-white hover:bg-clinic-primary hover:text-white text-clinic-primary border border-clinic-primary/30 text-xs font-semibold shadow-2xs transition-all w-fit"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>ดูใบเสร็จ / ใบสั่งการรักษา (A4)</span>
                          </a>
                        </div>

                        {/* Fee Summary Breakdown */}
                        <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-clinic-ink-soft">
                            {receipt.medicineTotal !== undefined && receipt.medicineTotal !== null && (
                              <div className="flex items-center gap-1.5">
                                <span className="inline-block w-2 h-2 rounded-full bg-clinic-terracotta"></span>
                                <span>ค่ายาสมุนไพร:</span>
                                <strong className="font-mono text-clinic-ink font-bold">฿{receipt.medicineTotal.toLocaleString()}</strong>
                              </div>
                            )}
                            {additionalItems.length > 0 && (
                              <div className="flex items-center gap-1.5">
                                <span className="inline-block w-2 h-2 rounded-full bg-clinic-primary"></span>
                                <span>ค่าบริการเพิ่มเติม ({additionalItems.length} รายการ):</span>
                                <strong className="font-mono text-clinic-ink font-bold">
                                  ฿{additionalItemsTotal.toLocaleString()}
                                </strong>
                              </div>
                            )}
                          </div>

                          <div className="text-right sm:text-right bg-white sm:bg-transparent px-3 py-1.5 sm:p-0 rounded border sm:border-0 border-slate-200">
                            <span className="text-xs text-clinic-ink-soft">ยอดชำระสุทธิ: </span>
                            <span className="font-mono font-bold text-base text-clinic-primary-deep">
                              ฿{(receipt.totalPrice ?? 0).toLocaleString()} บาท
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 p-3 rounded-control bg-clinic-bg/40 border border-clinic-line text-xs">
                        <span className="text-clinic-ink-soft flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-clinic-ink-muted" />
                          <span>ยังไม่มีใบเสร็จรับเงินสำหรับการรักษานี้</span>
                        </span>
                        <Link
                          href="/patient/reviews"
                          className="text-xs font-semibold text-amber-700 hover:text-amber-800 hover:underline flex items-center gap-1 shrink-0"
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>ให้คะแนน / รีวิวบริการ →</span>
                        </Link>
                      </div>
                    )}

                    {receipt && (
                      <div className="pt-2 flex justify-end">
                        <Link
                          href="/patient/reviews"
                          className="text-xs font-semibold text-amber-700 hover:text-amber-800 hover:underline flex items-center gap-1 shrink-0"
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>ให้คะแนน / รีวิวบริการ →</span>
                        </Link>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
