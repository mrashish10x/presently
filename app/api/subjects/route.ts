import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id || !session.user.schoolId || !session.user.role) {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const role = session.user.role.toUpperCase();

    if (!["ADMIN", "TEACHER", "STUDENT"].includes(role)) {
      return Response.json(
        { success: false, message: "Forbidden" },
        { status: 403 }
      );
    }

    let teacherId: string | undefined;
    let classId: string | undefined;

    if (role === "TEACHER") {
      const teacher = await prisma.teacher.findFirst({
        where: {
          userId: session.user.id,
          user: { schoolId: session.user.schoolId },
        },
        select: { id: true },
      });

      if (!teacher) {
        return Response.json(
          { success: false, message: "Teacher profile not found" },
          { status: 403 }
        );
      }

      teacherId = teacher.id;
    }

    if (role === "STUDENT") {
      const student = await prisma.student.findFirst({
        where: {
          userId: session.user.id,
          schoolClass: { schoolId: session.user.schoolId },
        },
        select: { classId: true },
      });

      if (!student) {
        return Response.json(
          { success: false, message: "Student profile not found" },
          { status: 403 }
        );
      }

      classId = student.classId;
    }

    const subjects = await prisma.subject.findMany({
      where: {
        schoolId: session.user.schoolId,
        ...(teacherId ? { teacherId } : {}),
        ...(classId ? { classId } : {}),
      },
      include: {
        teacher: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        schoolClass: true,
      },
      orderBy: { name: "asc" },
    });

    return Response.json({ success: true, subjects });

  } catch (error) {
    console.error("GET SUBJECTS ERROR:", error);

    return Response.json(
      { success: false, message: "Unable to fetch subjects" },
      { status: 500 }
    );
  }
}


// CREATE SUBJECT
export async function POST(request: Request) {
  try {
    const session = await auth();

    if (
      !session?.user?.id ||
      !session.user.schoolId ||
      session.user.role?.toUpperCase() !== "ADMIN"
    ) {
      return Response.json(
        { success: false, message: "Only school admins can add subjects." },
        { status: 403 }
      );
    }

    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const code = String(body.code ?? "").trim().toUpperCase();
    const teacherId = body.teacherId ? String(body.teacherId) : null;
    const classId = body.classId ? String(body.classId) : null;

    if (!name || !code) {
      return Response.json(
        { success: false, message: "Subject name and code are required." },
        { status: 400 }
      );
    }

    const schoolId = session.user.schoolId;

    // Check duplicate subject code
    const existing = await prisma.subject.findFirst({
      where: {
        schoolId,
        code,
      },
      select: { id: true },
    });

    if (existing) {
      return Response.json(
        { success: false, message: "This subject code already exists." },
        { status: 409 }
      );
    }

    // Validate teacher belongs to the same school
    if (teacherId) {
      const teacher = await prisma.teacher.findFirst({
        where: {
          id: teacherId,
          user: { schoolId },
        },
        select: { id: true },
      });

      if (!teacher) {
        return Response.json(
          { success: false, message: "Selected teacher does not belong to your school." },
          { status: 400 }
        );
      }
    }

    // Validate class belongs to the same school
    if (classId) {
      const schoolClass = await prisma.schoolClass.findFirst({
        where: {
          id: classId,
          schoolId,
        },
        select: { id: true },
      });

      if (!schoolClass) {
        return Response.json(
          { success: false, message: "Selected class does not belong to your school." },
          { status: 400 }
        );
      }
    }

    const subject = await prisma.subject.create({
      data: {
        name,
        code,
        schoolId,
        teacherId,
        classId,
      },
      include: {
        teacher: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        schoolClass: true,
      },
    });

    return Response.json(
      {
        success: true,
        message: "Subject added successfully.",
        subject,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("CREATE SUBJECT ERROR:", error);

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return Response.json(
        { success: false, message: "This subject code already exists." },
        { status: 409 }
      );
    }

    return Response.json(
      { success: false, message: "Unable to create subject. Please try again." },
      { status: 500 }
    );
  }
}