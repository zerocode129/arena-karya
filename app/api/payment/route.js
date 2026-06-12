// app/api/payment/route.js
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""; 
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("entry_payments")
      .select(`
        payment_id,
        amount,
        status,
        proof_image,
        notes,
        verified_at,
        competitions!inner (
          competition_name,
          events!inner (
            event_name
          )
        ),
        entries (
          entry_id,
          entry_name,
          entry_type,
          entry_members (
            member_id
          )
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("SUPABASE ERROR:", error);
      throw error;
    }

    const formattedData = data.map((item) => {
      // Menghitung jumlah member dari panjang array entry_members
      // Jika entry_members tidak ada/kosong, kita anggap minimal 1 (leader)
      const membersArray = item.entries?.entry_members || [];
      const memberCount = membersArray.length > 0 ? membersArray.length : 1;

      return {
        paymentId: item.payment_id,
        username: item.entries?.entry_name || `Entry #${item.entries?.entry_id || "Unknown"}`,
        profileImage: null, 
        eventName: item.competitions?.events?.event_name || "Unknown Event",
        competitionName: item.competitions?.competition_name || "Unknown Competition",
        entryType: item.entries?.entry_type || "individual", 
        memberCount: memberCount,
        amount: item.amount,
        paymentMethod: "Bank Transfer", 
        status: item.status,
        proofImage: item.proof_image,
        notes: item.notes,
        verifiedAt: item.verified_at ? new Date(item.verified_at).toLocaleDateString("id-ID") : null,
      };
    });

    return NextResponse.json({ success: true, data: formattedData });
  } catch (error) {
    console.error("API ROUTE ERROR:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch data" },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { paymentId, status, notes } = body;

    if (!paymentId || !status) {
      return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
    }

    const verifiedAt = status === "verified" || status === "rejected" ? new Date().toISOString() : null;

    const { error } = await supabase
      .from("entry_payments")
      .update({
        status: status,
        notes: notes || null,
        verified_at: verifiedAt,
      })
      .eq("payment_id", paymentId);

    if (error) throw error;

    return NextResponse.json({ success: true, message: `Payment ${status} successfully` });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update status" },
      { status: 500 }
    );
  }
}