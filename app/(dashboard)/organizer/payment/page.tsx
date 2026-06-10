"use client";

import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";

import DashboardBannerHeader from "@/components/ui/DashboardBannerHeader";
import FilterDropdown from "@/components/ui/FilterDropdown";
import Toast from "@/components/ui/Toast";
import ConfirmPopup from "@/components/ui/ConfirmPopup";

type PaymentStatus =
  | "pending"
  | "verified"
  | "rejected";

interface PaymentItem {
  paymentId: number;

  username: string;

  profileImage: string | null;

  eventName: string;

  competitionName: string;

  entryType: "team" | "individual";

  memberCount: number;

  amount: number;

  paymentMethod: string;

  status: PaymentStatus;

  proofImage: string;

  notes: string | null;

  verifiedAt: string | null;
}

const dummyPayments: PaymentItem[] = [
  {
    paymentId: 1,

    username: "Azka",

    profileImage: null,

    eventName: "UI/UX Design Challenge",

    competitionName: "Mobile App Redesign",

    entryType: "individual",

    memberCount: 1,

    amount: 50000,

    paymentMethod: "Bank Transfer",

    status: "pending",

    proofImage:
      "https://placehold.co/700x900/png",

    notes: null,

    verifiedAt: null,
  },

  {
    paymentId: 2,

    username: "Adli",

    profileImage: null,

    eventName: "UI/UX Design Challenge",

    competitionName: "Website Competition",

    entryType: "team",

    memberCount: 4,

    amount: 100000,

    paymentMethod: "QRIS",

    status: "verified",

    proofImage:
      "https://placehold.co/700x900/png",

    notes: null,

    verifiedAt: "2026-06-01",
  },

  {
    paymentId: 3,

    username: "Daffa",

    profileImage: null,

    eventName: "UI/UX Design Challenge",

    competitionName: "Website Competition",

    entryType: "team",

    memberCount: 3,

    amount: 100000,

    paymentMethod: "Transfer BCA",

    status: "rejected",

    proofImage:
      "https://placehold.co/700x900/png",

    notes:
      "Nominal transfer tidak sesuai dengan ketentuan pembayaran.",

    verifiedAt: "2026-06-01",
  },

  {
    paymentId: 4,

    username: "Kuraihan",

    profileImage: null,

    eventName: "Web Dev Hackathon",

    competitionName: "Frontend Challenge",

    entryType: "team",

    memberCount: 5,

    amount: 50000,

    paymentMethod: "Bank Mandiri",

    status: "pending",

    proofImage:
      "https://placehold.co/700x900/png",

    notes: null,

    verifiedAt: null,
  },
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat(
    "id-ID",
    {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }
  ).format(value);
}

function getStatusConfig(
  status: PaymentStatus
) {
  switch (status) {
    case "verified":
      return {
        label: "Verified",

        bg: "bg-[#C9E0FF]",

        text: "text-[#1A73E8]",
      };

    case "rejected":
      return {
        label: "Rejected",

        bg: "bg-[#D04B33]/20",

        text: "text-[#D04B33]",
      };

    default:
      return {
        label: "Processing",

        bg: "bg-[#FFF1C8]",

        text: "text-[#B28507]",
      };
  }
}

export default function OrganizerPaymentPage() {
  const [payments, setPayments] =
    useState(dummyPayments);

  const [selectedPayment, setSelectedPayment] =
    useState<PaymentItem | null>(null);

  const [search, setSearch] =
    useState("");

  const [eventFilter, setEventFilter] =
    useState("");

  const [
    competitionFilter,
    setCompetitionFilter,
  ] = useState("");

  const [reason, setReason] =
    useState("");

  const [showApprovePopup, setShowApprovePopup] =
    useState(false);

  const [showRejectPopup, setShowRejectPopup] =
    useState(false);

  const [toast, setToast] = useState({
    show: false,

    type: "success",

    message: "",
  });

  const eventOptions = useMemo(() => {
    const unique = [
      ...new Set(
        payments.map(
          (item) => item.eventName
        )
      ),
    ];

    return [
      {
        label: "All Events",

        value: "",
      },

      ...unique.map((item) => ({
        label: item,

        value: item,
      })),
    ];
  }, [payments]);

  const competitionOptions =
    useMemo(() => {
      const unique = [
        ...new Set(
          payments.map(
            (item) =>
              item.competitionName
          )
        ),
      ];

      return [
        {
          label: "All Competitions",

          value: "",
        },

        ...unique.map((item) => ({
          label: item,

          value: item,
        })),
      ];
    }, [payments]);

  const filteredPayments =
    useMemo(() => {
      return payments.filter(
        (payment) => {
          const keyword =
            search.toLowerCase();

          const matchSearch =
            payment.username
              .toLowerCase()
              .includes(keyword) ||
            payment.eventName
              .toLowerCase()
              .includes(keyword) ||
            payment.competitionName
              .toLowerCase()
              .includes(keyword);

          const matchEvent =
            !eventFilter ||
            payment.eventName ===
              eventFilter;

          const matchCompetition =
            !competitionFilter ||
            payment.competitionName ===
              competitionFilter;

          return (
            matchSearch &&
            matchEvent &&
            matchCompetition
          );
        }
      );
    }, [
      payments,
      search,
      eventFilter,
      competitionFilter,
    ]);

  const totalPayments =
    payments.length;

  const verifiedCount =
    payments.filter(
      (item) =>
        item.status === "verified"
    ).length;

  const pendingCount =
    payments.filter(
      (item) =>
        item.status === "pending"
    ).length;

  const rejectedCount =
    payments.filter(
      (item) =>
        item.status === "rejected"
    ).length;

    const showToast = (
    message: string,
    type:
      | "success"
      | "error"
      | "warning" = "success"
  ) => {
    setToast({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setToast({
        show: false,
        type: "success",
        message: "",
      });
    }, 3000);
  };

  return (
    <>
      <div className="p-6">
        <DashboardBannerHeader
          title="Payment Verification"
          subtitle="Verify participant payment proofs and manage payment status."
          searchQuery={search}
          onSearchChange={(e) =>
            setSearch(e.target.value)
          }
          searchPlaceholder="Search participant, event or competition..."
          customFilters={
            <>
              <FilterDropdown
                value={eventFilter}
                onChange={setEventFilter}
                options={eventOptions}
                label={
                  eventFilter ||
                  "All Events"
                }
              />

              <FilterDropdown
                value={competitionFilter}
                onChange={
                  setCompetitionFilter
                }
                options={
                  competitionOptions
                }
                label={
                  competitionFilter ||
                  "All Competitions"
                }
              />
            </>
          }
        />

        {/* STATISTICS */}

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
            <p className="text-sm text-[#777777]">
              Total Payments
            </p>

            <h2 className="text-3xl font-bold mt-2 text-[#2A2A2A]">
              {totalPayments}
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
            <p className="text-sm text-[#777777]">
              Verified
            </p>

            <h2 className="text-3xl font-bold mt-2 text-[#1A73E8]">
              {verifiedCount}
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
            <p className="text-sm text-[#777777]">
              Processing
            </p>

            <h2 className="text-3xl font-bold mt-2 text-[#B28507]">
              {pendingCount}
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-[#ECECEC] p-5">
            <p className="text-sm text-[#777777]">
              Rejected
            </p>

            <h2 className="text-3xl font-bold mt-2 text-[#D04B33]">
              {rejectedCount}
            </h2>
          </div>
        </div>

        {/* MAIN CONTENT */}

        <div className="grid grid-cols-[1.6fr_1fr] gap-6">
          {/* TABLE */}

          <div className="bg-white border border-[#ECECEC] rounded-xl overflow-hidden">
            {/* HEADER */}

            <div
              className="
                grid
                grid-cols-[70px_1.3fr_1.8fr_1fr_1fr_120px]
                px-5
                py-4
                border-b
                border-[#ECECEC]
                bg-[#FAFAFA]
              "
            >
              <div className="text-sm font-medium text-[#777777]">
                No
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#777777]">
                <Icon icon="mdi:format-text" />
                Name
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#777777]">
                <Icon icon="mdi:shape-outline" />
                Event / Competition
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#777777]">
                <Icon icon="mdi:cash" />
                Amount
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#777777]">
                <Icon icon="mdi:information-outline" />
                Status
              </div>

              <div className="flex items-center gap-2 text-sm font-medium text-[#777777]">
                <Icon icon="mdi:image-outline" />
                Proof
              </div>
            </div>

            {/* BODY */}

            <div className="p-3">
              {filteredPayments.map(
                (
                  payment,
                  index
                ) => {
                  const selected =
                    selectedPayment?.paymentId ===
                    payment.paymentId;

                  const status =
                    getStatusConfig(
                      payment.status
                    );

                  return (
                    <div
                      key={
                        payment.paymentId
                      }
                      onClick={() =>
                        setSelectedPayment(
                          payment
                        )
                      }
                      className={`
                        mb-2
                        cursor-pointer
                        transition-all
                        duration-200
                        grid
                        grid-cols-[70px_1.3fr_1.8fr_1fr_1fr_120px]
                        px-4
                        py-4
                        rounded-xl
                        border

                        ${
                          selected
                            ? "border-[#1A73E8] shadow-md bg-[#F9FBFF]"
                            : "border-transparent hover:bg-[#FAFAFA]"
                        }
                      `}
                    >
                      {/* NO */}

                      <div className="flex items-center text-sm text-[#777777]">
                        {index + 1}
                      </div>

                      {/* NAME */}

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#EAEAEA] flex items-center justify-center">
                          <Icon
                            icon="mdi:account"
                            className="text-xl"
                          />
                        </div>

                        <div>
                          <p className="font-medium text-[#2A2A2A]">
                            {
                              payment.username
                            }
                          </p>
                        </div>
                      </div>

                      {/* EVENT */}

                      <div>
                        <p className="font-medium text-[#2A2A2A]">
                          {
                            payment.eventName
                          }
                        </p>

                        <p className="text-sm text-[#777777] mt-1">
                          {
                            payment.competitionName
                          }
                        </p>

                        <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#1A73E8] bg-[#C9E0FF] px-3 py-1 text-xs text-[#1A73E8]">
                          {payment.entryType ===
                          "team" ? (
                            <>
                              <span>
                                {
                                  payment.memberCount
                                }
                              </span>

                              <span className="w-[3px] h-[3px] rounded-full bg-current" />

                              <span>
                                Team
                              </span>
                            </>
                          ) : (
                            <span>
                              Individual
                            </span>
                          )}
                        </div>
                      </div>

                      {/* AMOUNT */}

                      <div className="flex items-center">
                        <div className="rounded-md bg-[#F4F4F4] px-3 py-2 text-sm text-[#2A2A2A]">
                          {formatCurrency(
                            payment.amount
                          )}
                        </div>
                      </div>

                      {/* STATUS */}

                      <div className="flex items-center">
                        <div
                          className={`
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            px-3
                            py-1
                            ${status.bg}
                            ${status.text}
                          `}
                        >
                          <span className="w-[5px] h-[5px] rounded-full bg-current" />

                          <span className="text-sm">
                            {
                              status.label
                            }
                          </span>
                        </div>
                      </div>

                      {/* PROOF */}

                      <div className="flex items-center">
                        <img
                          src={
                            payment.proofImage
                          }
                          alt=""
                          className="w-14 h-14 rounded-lg object-cover border"
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
                    {/* DETAIL PANEL */}

          <div className="bg-white border border-[#ECECEC] rounded-xl p-5">
            {!selectedPayment ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-24">
                <Icon
                  icon="mdi:image-search-outline"
                  className="text-7xl text-[#D8D7D7]"
                />

                <h3 className="mt-5 text-lg font-semibold text-[#2A2A2A]">
                  Select Payment
                </h3>

                <p className="mt-2 text-sm text-[#777777] max-w-[260px]">
                  Select one payment row from the table
                  to review payment proof.
                </p>
              </div>
            ) : (
              <>
                {/* TOP HEADER */}

                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-[16px] text-[#2A2A2A] font-normal">
                      Bukti Pembayaran
                    </h3>

                    <p className="text-[15px] text-[#1A73E8] mt-1">
                      {selectedPayment.paymentMethod}
                    </p>
                  </div>

                  <a
                    href={selectedPayment.proofImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-lg
                      bg-[#1A73E8]
                      text-white
                      px-[22px]
                      py-[9px]
                      text-sm
                      hover:opacity-90
                    "
                  >
                    <Icon
                      icon="mdi:open-in-new"
                      className="text-lg"
                    />

                    <span>Buka</span>
                  </a>
                </div>

                {/* IMAGE */}

                <div className="border border-[#ECECEC] rounded-xl overflow-hidden bg-[#F8F8F8]">
                  <img
                    src={selectedPayment.proofImage}
                    alt="Payment Proof"
                    className="
                      w-full
                      h-[520px]
                      object-contain
                      bg-white
                    "
                  />
                </div>

                {/* PENDING */}

                {selectedPayment.status === "pending" && (
                  <div className="mt-6">
                    <label className="block text-sm text-[#2A2A2A] mb-2">
                      Rejection Reason
                    </label>

                    <textarea
                      value={reason}
                      onChange={(e) =>
                        setReason(e.target.value)
                      }
                      placeholder="Input rejection reason..."
                      className="
                        w-full
                        border
                        border-[#D8D7D7]
                        rounded-xl
                        p-3
                        min-h-[110px]
                        resize-none
                        outline-none
                        focus:border-[#1A73E8]
                      "
                    />

                    <div className="flex flex-col gap-3 mt-4">
                      <button
                        onClick={() =>
                          setShowApprovePopup(true)
                        }
                        className="
                          h-[48px]
                          rounded-xl
                          bg-green-600
                          text-white
                          font-semibold
                          hover:bg-green-700
                          transition-colors
                        "
                      >
                        Terima Pembayaran
                      </button>

                      <button
                        onClick={() =>
                          setShowRejectPopup(true)
                        }
                        className="
                          h-[48px]
                          rounded-xl
                          bg-red-600
                          text-white
                          font-semibold
                          hover:bg-red-700
                          transition-colors
                        "
                      >
                        Tolak Pembayaran
                      </button>
                    </div>
                  </div>
                )}

                {/* VERIFIED */}

                {selectedPayment.status ===
                  "verified" && (
                  <div className="mt-6">
                    <p className="text-[12px] text-[#D8D7D7]">
                      Confirmation Date
                    </p>

                    <p className="text-sm text-[#777777] mt-1">
                      {selectedPayment.verifiedAt}
                    </p>

                    <div className="mt-4">
                      <p className="font-semibold text-[16px] text-[#1A73E8]">
                        Pembayaran Diterima
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="text-[15px] text-[#2A2A2A]">
                        Dengan Nominal :
                      </p>

                      <p className="text-[24px] font-medium text-[#2A2A2A] mt-2">
                        {formatCurrency(
                          selectedPayment.amount
                        )}
                      </p>
                    </div>
                  </div>
                )}

                {/* REJECTED */}

                {selectedPayment.status ===
                  "rejected" && (
                  <div className="mt-6">
                    <p className="text-[12px] text-[#D8D7D7]">
                      Confirmation Date
                    </p>

                    <p className="text-sm text-[#777777] mt-1">
                      {selectedPayment.verifiedAt}
                    </p>

                    <div className="mt-4">
                      <p className="font-semibold text-[16px] text-[#D04B33]">
                        Pembayaran Ditolak
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="text-[15px] text-[#2A2A2A]">
                        Dikarenakan Alasan :
                      </p>

                      <div
                        className="
                          mt-2
                          rounded-xl
                          border
                          border-[#ECECEC]
                          bg-[#FAFAFA]
                          p-4
                          text-sm
                          text-[#2A2A2A]
                        "
                      >
                        {selectedPayment.notes}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
                <ConfirmPopup
          isOpen={showApprovePopup}
          title="Verify Payment?"
          message="Are you sure you want to verify this payment?"
          onCancel={() =>
            setShowApprovePopup(false)
          }
          onConfirm={() => {
            if (!selectedPayment) return;

            setPayments((prev) =>
              prev.map((item) =>
                item.paymentId ===
                selectedPayment.paymentId
                  ? {
                      ...item,
                      status: "verified",
                      verifiedAt:
                        new Date().toLocaleDateString(
                          "id-ID"
                        ),
                    }
                  : item
              )
            );

            setSelectedPayment({
              ...selectedPayment,
              status: "verified",
              verifiedAt:
                new Date().toLocaleDateString(
                  "id-ID"
                ),
            });

            setShowApprovePopup(false);

            showToast(
              "Payment verified successfully",
              "success"
            );
          }}
        />

        <ConfirmPopup
          isOpen={showRejectPopup}
          title="Reject Payment?"
          message="Are you sure you want to reject this payment?"
          onCancel={() =>
            setShowRejectPopup(false)
          }
          onConfirm={() => {
            if (!selectedPayment) return;

            if (!reason.trim()) {
              showToast(
                "Please provide rejection reason",
                "warning"
              );

              return;
            }

            setPayments((prev) =>
              prev.map((item) =>
                item.paymentId ===
                selectedPayment.paymentId
                  ? {
                      ...item,
                      status: "rejected",
                      notes: reason,
                      verifiedAt:
                        new Date().toLocaleDateString(
                          "id-ID"
                        ),
                    }
                  : item
              )
            );

            setSelectedPayment({
              ...selectedPayment,
              status: "rejected",
              notes: reason,
              verifiedAt:
                new Date().toLocaleDateString(
                  "id-ID"
                ),
            });

            setShowRejectPopup(false);

            setReason("");

            showToast(
              "Payment rejected",
              "error"
            );
          }}
        />

        <Toast
          show={toast.show}
          type={toast.type}
          message={toast.message}
        />
      </div>
    </>
  );
}