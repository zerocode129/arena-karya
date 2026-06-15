"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { createBrowserClient } from "@supabase/ssr";
import ConfirmPopup from "@/components/ui/ConfirmPopup";
import Toast from "@/components/ui/Toast";

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const defaultAvatar =
  "https://ui-avatars.com/api/?name=Judge&background=1A73E8&color=fff";

const educationOptions = [
  { label: "D3/Ahli Madya", value: "diploma3" },
  { label: "D4/Sarjana Terapan", value: "diploma4" },
  { label: "S1/Sarjana", value: "bachelor" },
  { label: "S2/Magister", value: "master" },
  { label: "S3/Doktor", value: "doctoral" },
];

export default function JudgeProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [preview, setPreview] = useState(defaultAvatar);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [oldProfileImage, setOldProfileImage] = useState<string | null>(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    speciality: "",
    bio: "",
    lastEducation: "bachelor",
    institution: "",
    prefix: "",
    suffix: "",
  });

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        showToast("error", "User belum login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select(
          `
          id,
          username,
          profile_image,
          phone,
          judges (
            bio,
            speciality,
            institution,
            last_education,
            prefix,
            suffix
          )
        `
        )
        .eq("id", user.id)
        .single();

      if (error) throw error;

      const judge = Array.isArray(data.judges)
        ? data.judges[0]
        : data.judges;

      setForm({
        username: data.username || "",
        email: user.email || "",
        phone: data.phone || "",
        speciality: judge?.speciality || "",
        bio: judge?.bio || "",
        lastEducation: judge?.last_education || "bachelor",
        institution: judge?.institution || "",
        prefix: judge?.prefix || "",
        suffix: judge?.suffix || "",
      });

      setOldProfileImage(data.profile_image || null);

      if (data.profile_image) {
        const { data: publicUrl } = supabase.storage
          .from("profiles")
          .getPublicUrl(`judges/${data.profile_image}`);

        setPreview(publicUrl.publicUrl);
      }
    } catch (error) {
      console.error(error);
      showToast("error", "Gagal mengambil data profile");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      showToast("error", "Ukuran foto maksimal 2 MB");
      return;
    }

    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];

    if (!allowedTypes.includes(file.type)) {
      showToast("error", "Format foto harus PNG, JPEG, atau JPG");
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleConfirm = async () => {
    setShowConfirm(false);
    setSaving(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        showToast("error", "User belum login");
        return;
      }

      let newFileName = oldProfileImage;

      if (selectedFile) {
        const fileExt = selectedFile.name.split(".").pop();
        newFileName = `${user.id}-${Date.now()}.${fileExt}`;

        if (oldProfileImage) {
          await supabase.storage
            .from("profiles")
            .remove([`judges/${oldProfileImage}`]);
        }

        const { error: uploadError } = await supabase.storage
          .from("profiles")
          .upload(`judges/${newFileName}`, selectedFile, {
            upsert: true,
          });

        if (uploadError) throw uploadError;
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          username: form.username,
          phone: form.phone,
          profile_image: newFileName,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      const { error: judgeError } = await supabase
        .from("judges")
        .update({
          bio: form.bio,
          speciality: form.speciality,
          institution: form.institution,
          last_education: form.lastEducation,
          prefix: form.prefix,
          suffix: form.suffix,
        })
        .eq("profile_id", user.id);

      if (judgeError) throw judgeError;

      setOldProfileImage(newFileName);
      setSelectedFile(null);
      showToast("success", "Profil berhasil diupdate!");
    } catch (error) {
      console.error(error);
      showToast("error", "Profil gagal diupdate");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-white px-10 py-8">
        <div className="rounded-xl border border-gray-200 bg-white p-10 shadow-sm">
          Loading profile...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-10 py-8">
      <section className="rounded-xl border border-gray-200 bg-white px-16 py-10 shadow-sm">
        <div className="flex items-center gap-16">
          <div className="h-28 w-28 overflow-hidden rounded-full bg-gray-300">
            <img
              src={preview}
              alt="Profile"
              className="h-full w-full object-cover"
              onError={() => setPreview(defaultAvatar)}
            />
          </div>

          <div className="flex-1">
            <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1A73E8] text-sm text-white">
              <Icon icon="mdi:camera-outline" />
              Unggah Foto Profile Baru
              <input
                type="file"
                accept=".png,.jpg,.jpeg"
                className="hidden"
                onChange={handleUpload}
              />
            </label>

            <p className="mt-2 text-sm text-gray-700">
              Disarankan foto Berukuran <b>800 x 800</b> dengan format{" "}
              <b>.PNG, .JPEG, .JPG</b> - maks. <b>2 MB</b>
            </p>
            <p className="text-sm text-gray-700">
              Foto berbentuk Persegi dianjurkan
            </p>
          </div>
        </div>

        <hr className="my-10 border-gray-300" />

        <section>
          <SectionTitle
            title="Informasi Pribadi"
            subtitle="Data Diri diisi untuk Kepentingan Administrasi dan Perlombaan"
          />

          <div className="mt-6 rounded-md border border-gray-300 px-6 py-6">
            <div className="grid grid-cols-2 gap-x-32 gap-y-7">
              <InputField
                label="Nama Lengkap"
                value={form.username}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, username: value }))
                }
              />

              <div>
                <InputField label="Email" value={form.email} disabled />
                <p className="mt-2 text-xs text-gray-600">
                  Email tidak bisa dirubah
                </p>
              </div>

              <InputField
                label="Keahlian"
                value={form.speciality}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, speciality: value }))
                }
              />

              <InputField
                label="Nomor Telepon"
                value={form.phone}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, phone: value }))
                }
              />

              <div className="col-span-2">
                <TextareaField
                  label="Bio"
                  value={form.bio}
                  placeholder="Masukkan Bio Anda..."
                  onChange={(value) =>
                    setForm((prev) => ({ ...prev, bio: value }))
                  }
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <SectionTitle
            title="Data Pendidikan"
            subtitle="Data Pendidikan Anda diisi untuk Kepentingan Administrasi dan Perlombaan"
          />

          <div className="mt-6 rounded-md border border-gray-300 px-6 py-6">
            <div className="grid grid-cols-2 gap-x-32 gap-y-7">
              <SelectField
                label="Pendidikan Terakhir"
                value={form.lastEducation}
                options={educationOptions}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, lastEducation: value }))
                }
              />

              <InputField
                label="Nama Instansi Pendidikan"
                value={form.institution}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, institution: value }))
                }
              />

              <SelectField
                label="Gelar Depan"
                value={form.prefix}
                options={[
                  { label: "-", value: "" },
                  { label: "Dr.", value: "Dr." },
                  { label: "Drg.", value: "Drg." },
                  { label: "H.", value: "H." },
                  { label: "Hj.", value: "Hj." },
                  { label: "Ir.", value: "Ir." },
                  { label: "Prof.", value: "Prof." },
                  { label: "Prof. Dr.", value: "Prof. Dr." },
                ]}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, prefix: value }))
                }
              />

              <SelectField
                label="Gelar Belakang"
                value={form.suffix}
                options={[
                  { label: "-", value: "" },
                  { label: "A.Md.", value: "A.Md." },
                  { label: "A.Md.Keb.", value: "A.Md.Keb." },
                  { label: "A.Md.Kep.", value: "A.Md.Kep." },
                  { label: "A.Md.T.", value: "A.Md.T." },
                  { label: "S.Ak.", value: "S.Ak." },
                  { label: "S.A.P.", value: "S.A.P." },
                  { label: "S.Ars.", value: "S.Ars." },
                  { label: "S.Ds.", value: "S.Ds." },
                  { label: "S.E.", value: "S.E." },
                  { label: "S.Farm.", value: "S.Farm." },
                  { label: "S.H.", value: "S.H." },
                  { label: "S.Hum.", value: "S.Hum." },
                  { label: "S.I.Kom.", value: "S.I.Kom." },
                  { label: "S.Ked.", value: "S.Ked." },
                  { label: "S.Kep.", value: "S.Kep." },
                  { label: "S.Kom.", value: "S.Kom." },
                  { label: "S.P.", value: "S.P." },
                  { label: "S.Pd.", value: "S.Pd." },
                  { label: "S.Psi.", value: "S.Psi." },
                  { label: "S.S.", value: "S.S." },
                  { label: "S.Si.", value: "S.Si." },
                  { label: "S.Sos.", value: "S.Sos." },
                  { label: "S.T.", value: "S.T." },
                  { label: "S.Tr.", value: "S.Tr." },
                  { label: "M.A.", value: "M.A." },
                  { label: "M.Ak.", value: "M.Ak." },
                  { label: "M.B.A.", value: "M.B.A." },
                  { label: "M.Cs.", value: "M.Cs." },
                  { label: "M.Kes.", value: "M.Kes." },
                  { label: "M.Kom.", value: "M.Kom." },
                  { label: "M.M.", value: "M.M." },
                  { label: "M.Pd.", value: "M.Pd." },
                  { label: "M.Psi.", value: "M.Psi." },
                  { label: "M.Sc.", value: "M.Sc." },
                  { label: "M.Si.", value: "M.Si." },
                  { label: "M.T.", value: "M.T." },
                  { label: "Dr.", value: "Dr." },
                  { label: "Ph.D.", value: "Ph.D." },
                ]}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, suffix: value }))
                }
              />
            </div>
          </div>
        </section>

        <button
          disabled={saving}
          onClick={() => setShowConfirm(true)}
          className="mt-8 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#1A73E8] text-sm text-white disabled:opacity-60"
        >
          <Icon icon="mdi:content-save-outline" className="text-lg" />
          {saving ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </section>

      <ConfirmPopup
        isOpen={showConfirm}
        title={"Apakah anda yakin ingin mengubah\nProfile anda ?"}
        message="Profile yang telah diedit dapat diubah kembali jika terdapat kesalahan input data"
        onCancel={() => setShowConfirm(false)}
        onConfirm={handleConfirm}
      />

      <Toast show={toast.show} type={toast.type} message={toast.message} />
    </main>
  );
}

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1 text-sm font-bold text-black">
        <Icon icon="mdi:information-outline" />
        {title}
      </div>
      <p className="text-xs text-gray-600">{subtitle}</p>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-gray-700">{label}</label>
      <input
        disabled={disabled}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`h-8 w-full rounded border px-3 text-xs outline-none ${
          disabled
            ? "border-gray-200 bg-gray-100 text-gray-400"
            : "border-gray-300 bg-white focus:border-[#1A73E8]"
        }`}
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-gray-700">{label}</label>
      <textarea
        rows={3}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full resize-none rounded border border-gray-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#1A73E8]"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange?: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs text-gray-700">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="h-8 w-full rounded border border-gray-300 bg-white px-3 text-xs outline-none focus:border-[#1A73E8]"
      >
        {options.map((option) => (
          <option key={option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}