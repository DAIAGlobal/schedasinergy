-- Datos de desarrollo: ejecutar solo después de la migración inicial.
-- No contiene contraseñas ni crea cuentas en auth.users.
insert into public.users (id, nome, cognome, email, ruolo) values
('00000000-0000-0000-0000-000000000001', 'Anna', 'Rossi', 'anna.rossi@example.test', 'titolare'),
('00000000-0000-0000-0000-000000000002', 'Luca', 'Bianchi', 'luca.bianchi@example.test', 'istruttore'),
('00000000-0000-0000-0000-000000000003', 'Giulia', 'Verdi', 'giulia.verdi@example.test', 'cliente'),
('00000000-0000-0000-0000-000000000004', 'Marco', 'Neri', 'marco.neri@example.test', 'cliente')
on conflict (id) do update set nome = excluded.nome, cognome = excluded.cognome, email = excluded.email, ruolo = excluded.ruolo;

insert into public.esercizi (nome, gruppo_muscolare, tipologia, descrizione, created_by) values
('Leg press', 'Quadricipiti', 'Macchine e attrezzature', 'Spinta delle gambe su pressa.', '00000000-0000-0000-0000-000000000002'),
('Leg extension', 'Quadricipiti', 'Macchine e attrezzature', 'Estensione controllata del ginocchio.', '00000000-0000-0000-0000-000000000002'),
('Leg curl', 'Femorali', 'Macchine e attrezzature', 'Flessione del ginocchio alla macchina.', '00000000-0000-0000-0000-000000000002'),
('Lat machine', 'Dorso', 'Macchine e attrezzature', 'Trazioni verticali guidate.', '00000000-0000-0000-0000-000000000002'),
('Chest press', 'Petto', 'Macchine e attrezzature', 'Spinta orizzontale guidata.', '00000000-0000-0000-0000-000000000002'),
('Rematore alla macchina', 'Dorso', 'Macchine e attrezzature', 'Tirata orizzontale guidata.', '00000000-0000-0000-0000-000000000002'),
('Alzate laterali ai cavi', 'Spalle', 'Macchine e attrezzature', 'Abduzione controllata delle spalle.', '00000000-0000-0000-0000-000000000002'),
('Calf machine', 'Polpacci', 'Macchine e attrezzature', 'Sollevamento dei talloni guidato.', '00000000-0000-0000-0000-000000000002'),
('Squat con bilanciere', 'Quadricipiti', 'Manubri e bilancieri', 'Squat libero con bilanciere.', '00000000-0000-0000-0000-000000000002'),
('Stacco rumeno', 'Femorali', 'Manubri e bilancieri', 'Hip hinge con bilanciere.', '00000000-0000-0000-0000-000000000002'),
('Panca piana con bilanciere', 'Petto', 'Manubri e bilancieri', 'Spinta orizzontale con bilanciere.', '00000000-0000-0000-0000-000000000002'),
('Military press', 'Spalle', 'Manubri e bilancieri', 'Spinta verticale in piedi.', '00000000-0000-0000-0000-000000000002'),
('Rematore con manubrio', 'Dorso', 'Manubri e bilancieri', 'Tirata unilaterale con manubrio.', '00000000-0000-0000-0000-000000000002'),
('Curl con manubri', 'Bicipiti', 'Manubri e bilancieri', 'Flessione del gomito alternata.', '00000000-0000-0000-0000-000000000002'),
('French press', 'Tricipiti', 'Manubri e bilancieri', 'Estensione del gomito sopra la testa.', '00000000-0000-0000-0000-000000000002'),
('Push-up', 'Petto', 'Corpo libero', 'Piegamenti a terra.', '00000000-0000-0000-0000-000000000002'),
('Squat a corpo libero', 'Quadricipiti', 'Corpo libero', 'Squat senza sovraccarico.', '00000000-0000-0000-0000-000000000002'),
('Affondi alternati', 'Glutei', 'Corpo libero', 'Affondi in avanzamento alternati.', '00000000-0000-0000-0000-000000000002'),
('Plank', 'Core', 'Corpo libero', 'Tenuta isometrica in appoggio.', '00000000-0000-0000-0000-000000000002'),
('Trazioni alla sbarra', 'Dorso', 'Corpo libero', 'Trazione verticale alla sbarra.', '00000000-0000-0000-0000-000000000002'),
('Dip alle parallele', 'Tricipiti', 'Corpo libero', 'Spinta alle parallele.', '00000000-0000-0000-0000-000000000002'),
('Burpee', 'Total body', 'Esercizi funzionali', 'Sequenza dinamica a corpo libero.', '00000000-0000-0000-0000-000000000002'),
('Kettlebell swing', 'Glutei', 'Esercizi funzionali', 'Slancio dell''anca con kettlebell.', '00000000-0000-0000-0000-000000000002'),
('Farmer walk', 'Core', 'Esercizi funzionali', 'Camminata con carichi.', '00000000-0000-0000-0000-000000000002'),
('Step-up', 'Quadricipiti', 'Esercizi funzionali', 'Salita controllata su rialzo.', '00000000-0000-0000-0000-000000000002'),
('Battle rope', 'Spalle', 'Esercizi funzionali', 'Onde alternate con corde.', '00000000-0000-0000-0000-000000000002'),
('EMOM burpee', 'Total body', 'Circuiti HIIT e altri programmi', 'Burpee a inizio di ogni minuto.', '00000000-0000-0000-0000-000000000002'),
('Tabata squat', 'Quadricipiti', 'Circuiti HIIT e altri programmi', 'Intervalli 20/10 di squat.', '00000000-0000-0000-0000-000000000002'),
('Circuito full body', 'Total body', 'Circuiti HIIT e altri programmi', 'Circuito a stazioni total body.', '00000000-0000-0000-0000-000000000002'),
('Interval running', 'Cardio', 'Circuiti HIIT e altri programmi', 'Corsa a intervalli.', '00000000-0000-0000-0000-000000000002')
on conflict (nome) do update set
  gruppo_muscolare = excluded.gruppo_muscolare,
  tipologia = excluded.tipologia,
  descrizione = excluded.descrizione,
  created_by = excluded.created_by,
  attivo = true;
