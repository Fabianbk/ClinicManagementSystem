import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getRecordTreatmentsByPatientId } from "@/lib/resources/record-treatments";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { FileText, CalendarPlus } from "lucide-react";
import { PatientTreatmentListClient } from "@/components/patient/PatientTreatmentListClient";

export default async function PatientTreatmentsPage() {
  const session = await getSession();
  if (!session || session.role !== "PATIENT") {
    redirect("/patient/login");
  }

  const treatmentsData = await getRecordTreatmentsByPatientId(session.id, 0, 50).catch(
    () => ({ content: [] })
  );

  const treatments = treatmentsData.content || [];

  return (
    <div className="space-y-6 pb-16 font-body text-clinic-ink">
      {/* Header */}
      <PageHeader
        icon={<FileText className="w-5 h-5 text-clinic-primary" />}
        title="ประวัติการรักษาและยา (Treatment History)"
        subtitle="บันทึกประวัติการตรวจรักษา คำแนะนำการปฏิบัติตัวจากแพทย์ รายการยาสมุนไพร และใบเสร็จรับเงิน"
        actions={
          <Button asChild variant="terracotta" size="sm" className="gap-1.5 shadow-xs">
            <Link href="/patient/book">
              <CalendarPlus className="w-4 h-4" />
              <span>+ จองคิวนัดหมายใหม่</span>
            </Link>
          </Button>
        }
      />

      {/* Treatments List */}
      {treatments.length > 0 ? (
        <PatientTreatmentListClient treatments={treatments} />
      ) : (
        <EmptyState
          icon={<FileText className="w-6 h-6 text-clinic-primary" />}
          title="ยังไม่มีประวัติการบันทึกการรักษา"
          description="เมื่อท่านเข้ารับการตรวจรักษาที่คลินิก คำแนะนำจากแพทย์ รายการยาสมุนไพร และใบเสร็จรับเงินจะแสดงที่นี่"
          action={
            <Button asChild variant="terracotta" size="sm">
              <Link href="/patient/book">
                <CalendarPlus className="w-4 h-4 mr-1.5" />
                <span>+ จองคิวออนไลน์ตอนนี้</span>
              </Link>
            </Button>
          }
        />
      )}
    </div>
  );
}
