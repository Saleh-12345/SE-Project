import { Router, type IRouter } from "express";
import { eq, like } from "drizzle-orm";
import { db, doctorsTable } from "@workspace/db";
import {
  ListDoctorsQueryParams,
  GetDoctorParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/doctors", async (req, res): Promise<void> => {
  const parsed = ListDoctorsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let query = db.select().from(doctorsTable);

  if (parsed.data.specialty) {
    const doctors = await db
      .select()
      .from(doctorsTable)
      .where(like(doctorsTable.specialty, `%${parsed.data.specialty}%`));
    res.json(doctors);
    return;
  }

  const doctors = await query;
  res.json(doctors);
});

router.get("/doctors/:id", async (req, res): Promise<void> => {
  const params = GetDoctorParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [doctor] = await db
    .select()
    .from(doctorsTable)
    .where(eq(doctorsTable.id, params.data.id));

  if (!doctor) {
    res.status(404).json({ error: "Doctor not found" });
    return;
  }

  res.json(doctor);
});

export default router;
