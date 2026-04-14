const { createApp, ref, computed, onMounted } = Vue;

createApp({
    setup() {
        const userName = ref(""); 
        const nameInput = ref(""); 
        const currentPage = ref(2); 
        const history = ref([]);
        const showCertificate = ref(false);

        onMounted(() => {
            const savedName = localStorage.getItem('hafalan_user_name');
            const savedPage = localStorage.getItem('hafalan_page');
            const savedHistory = localStorage.getItem('hafalan_history');
            
            if (savedName) userName.value = savedName;
            if (savedPage) currentPage.value = parseInt(savedPage);
            if (savedHistory) history.value = JSON.parse(savedHistory);
        });

        const saveName = () => {
            if (nameInput.value.trim()) {
                userName.value = nameInput.value.trim();
                localStorage.setItem('hafalan_user_name', userName.value);
            }
        };

        const totalPercent = computed(() => {
            if (currentPage.value >= 604) return "100";
            const percent = ((currentPage.value - 1) / 604 * 100);
            return percent.toFixed(1);
        });

        const currentJuz = computed(() => {
            if (currentPage.value <= 1) return 1;
            let juz = Math.ceil((currentPage.value - 1) / 20);
            return juz > 30 ? 30 : juz; 
        });

        const juzPageCount = computed(() => {
            const progressInPages = currentPage.value - 2;
            const pagesInCurrentJuz = progressInPages % 20;
            return progressInPages > 0 && pagesInCurrentJuz === 0 ? 20 : pagesInCurrentJuz;
        });

        const juzPercent = computed(() => {
            return (juzPageCount.value / 20) * 100;
        });

        const finishDate = computed(() => {
            if (currentPage.value > 604) return "Sudah Khatam";
            const remainingPages = 604 - (currentPage.value - 1);
            const remainingDays = Math.ceil(remainingPages / 2);
            const date = new Date();
            date.setDate(date.getDate() + remainingDays);
            return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        });

        const isDoneToday = computed(() => {
            if (history.value.length === 0) return false;
            const lastEntry = history.value[history.value.length - 1];
            const today = new Date().toLocaleDateString('id-ID', { 
                weekday: 'long', day: 'numeric', month: 'short', year: 'numeric'
            });
            return lastEntry.date === today;
            // return false; 
        });

        const markComplete = () => {
            if (currentPage.value >= 604) {
                showCertificate.value = true;
                return;
            }

            const pagesDone = `${currentPage.value}-${currentPage.value + 1}`;
            const today = new Date().toLocaleDateString('id-ID', { 
                weekday: 'long', day: 'numeric', month: 'short', year: 'numeric'
            });

            if (currentPage.value >= 603) {
                currentPage.value = 605; 
            } else {
                currentPage.value += 2;
            }
            
            history.value.push({ pages: pagesDone, date: today });
            saveToLocal();

            if (currentPage.value > 604) {
                showCertificate.value = true;
            }
        };

        const saveToLocal = () => {
            localStorage.setItem('hafalan_page', currentPage.value);
            localStorage.setItem('hafalan_history', JSON.stringify(history.value));
        };

        const resetData = () => {
            if (confirm("Hapus semua progres dan mulai dari nol?")) {
                localStorage.clear();
                location.reload();
            }
        };

        return {
            userName, nameInput, saveName,
            currentPage, currentJuz, totalPercent,
            finishDate, history, markComplete,
            resetData, juzPageCount, juzPercent,
            showCertificate, isDoneToday
        };
    }
}).mount('#app');