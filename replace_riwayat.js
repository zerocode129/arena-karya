const fs = require('fs');
const file = '/mnt/01DB9F40F6DACF60/arenakarya/arena-karya/app/(dashboard)/peserta/riwayat-lomba/page.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add import
if (!content.includes("import { createClient }")) {
  content = content.replace("import React, { useState, useEffect } from 'react';", "import React, { useState, useEffect } from 'react';\nimport { createClient } from '@/utils/supabase/client';");
}

// Replace dummy data
const stateCode = `  const [dataRiwayat, setDataRiwayat] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRiwayat = async () => {
      try {
        const supabase = createClient();
        const { data: userData } = await supabase.auth.getUser();
        
        if (!userData.user) {
          setIsLoading(false);
          return;
        }

        const { data: participantData } = await supabase
          .from('participants')
          .select('participant_id')
          .eq('profile_id', userData.user.id)
          .single();

        if (!participantData) {
          setIsLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('entries')
          .select(\`
            entry_id,
            competitions (
              competition_name,
              type,
              status,
              events (
                event_name,
                location,
                start_date,
                end_date,
                organizers (
                  organization_name
                )
              )
            ),
            awards (
              award_categories (
                category_name
              )
            ),
            entry_members (
              participants (
                profiles (
                  profile_image
                )
              )
            )
          \`)
          .eq('leader_id', participantData.participant_id);

        if (error) throw error;

        if (data) {
          const formatted = data.map((item: any) => {
            const comp = item.competitions;
            if (!comp) return null;
            const event = comp.events;
            const organizer = event?.organizers || {};
            
            const startDate = event?.start_date ? new Date(event.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
            const endDate = event?.end_date ? new Date(event.end_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
            const dateRange = (startDate && endDate) ? \`\${startDate} - \${endDate}\` : (startDate || 'Belum ditentukan');

            let hasil = 'Peserta';
            let hasilColor = 'bg-[#E5E7EB] text-[#4B5563]';
            if (item.awards && item.awards.length > 0) {
              const catName = item.awards[0]?.award_categories?.category_name;
              if (catName) {
                hasil = catName;
                if (catName.toLowerCase().includes('1')) hasilColor = 'bg-[#1A73E8] text-white';
                else if (catName.toLowerCase().includes('2')) hasilColor = 'bg-[#E5E7EB] text-[#4B5563]';
                else hasilColor = 'bg-[rgba(244,180,0,0.49)] text-[#2A2A2A]';
              }
            }

            const avatars = (item.entry_members || []).map((m: any) => m.participants?.profiles?.profile_image || '/images/default-avatar.png');

            return {
              id: item.entry_id,
              title: comp.competition_name || 'Tanpa Judul',
              event: event?.event_name || '-',
              kategori: comp.type === 'team' ? 'Tim' : 'Individu',
              penyelenggara: organizer.organization_name || '-',
              lokasi: event?.location || 'Online',
              tanggal: dateRange,
              tipe: comp.type === 'team' ? 'Tim' : 'Pribadi',
              avatars: avatars,
              hasil: hasil,
              hasilColor: hasilColor
            };
          }).filter(Boolean);

          setDataRiwayat(formatted);
        }
      } catch (error) {
        console.error('Error fetching riwayat:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRiwayat();
  }, []);`;

const dummyDataRegex = /\/\/ 2\. DATA SOURCE \(Tepat 5 Data Dummy\)[\s\S]*?(?=\/\/ 3\. LOGIKA FILTERING & SORTING)/;
content = content.replace(dummyDataRegex, stateCode + '\n\n  // 3. LOGIKA FILTERING & SORTING\n');

fs.writeFileSync(file, content, 'utf8');
console.log('File updated successfully');
