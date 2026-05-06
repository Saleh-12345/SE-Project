import { useListAppointments } from "@workspace/api-client-react";
import { formatDate, formatPKR } from "@/lib/format";
import { Users, Search, CalendarDays, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function DoctorPatients() {
  const [search, setSearch] = useState("");
  const { data: upcoming, isLoading: l1 } = useListAppointments({ status: "upcoming" });
  const { data: completed, isLoading: l2 } = useListAppointments({ status: "completed" });
  const { data: cancelled } = useListAppointments({ status: "cancelled" });

  const all = [...(upcoming ?? []), ...(completed ?? []), ...(cancelled ?? [])];

  // Group by doctor name as a proxy for "patient" — in real system would group by patientId
  const patientMap = new Map<string, { name: string; specialty: string; total: number; lastDate: string; spent: number; lastStatus: string }>();
  all.forEach(a => {
    const key = `${a.doctorName}-${a.specialty}`;
    const existing = patientMap.get(key);
    if (!existing) {
      patientMap.set(key, { name: a.doctorName, specialty: a.specialty, total: 1, lastDate: a.date, spent: a.fee, lastStatus: a.status });
    } else {
      existing.total++;
      existing.spent += a.fee;
      if (a.date > existing.lastDate) { existing.lastDate = a.date; existing.lastStatus = a.status; }
    }
  });

  const patients = Array.from(patientMap.values()).filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.specialty.toLowerCase().includes(search.toLowerCase())
  );

  if (l1 || l2) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-10 w-72" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Patient Records</h1>
          <p className="text-muted-foreground mt-1">{patients.length} patients in your practice.</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
          <Users className="h-4 w-4" /> {patients.length} Patients
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search patients..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {patients.length === 0 ? (
        <div className="py-20 flex flex-col items-center border border-dashed rounded-xl">
          <Users className="h-12 w-12 text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No patients found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patients.map((patient, i) => (
            <Card key={i} className="shadow-sm hover:shadow-md transition-shadow border-border">
              <CardContent className="p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-lg shrink-0">
                    {patient.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{patient.name}</h3>
                    <p className="text-sm text-muted-foreground">{patient.specialty}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Visits</span>
                    <span className="font-medium">{patient.total}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-1"><Wallet className="h-3.5 w-3.5" /> Total Paid</span>
                    <span className="font-medium text-primary">{formatPKR(patient.spent)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Last Visit</span>
                    <span className="font-medium">{formatDate(patient.lastDate)}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <Badge className={
                    patient.lastStatus === "upcoming" ? "bg-blue-100 text-blue-700 border-blue-200" :
                    patient.lastStatus === "completed" ? "bg-green-100 text-green-700 border-green-200" :
                    "bg-gray-100 text-gray-700 border-gray-200"
                  }>
                    {patient.lastStatus}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
