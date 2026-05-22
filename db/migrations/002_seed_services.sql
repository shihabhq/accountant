-- ─── Seed services ────────────────────────────────────────────────────────────
insert into services (slug, name, description, duration_minutes, price_hint, display_order) values
  ('dichiarazione-redditi',   'Dichiarazione dei Redditi',  '730, Redditi PF, dichiarazioni per privati e autonomi.',                                          60, 'a partire da €150',       1),
  ('apertura-partita-iva',    'Apertura Partita IVA',       'Codice ATECO, regime fiscale, INPS, comunicazioni iniziali.',                                      45, 'a partire da €100',       2),
  ('regime-forfettario',      'Regime Forfettario',         'Gestione completa per freelance: fatture, scadenze, imposta sostitutiva.',                         45, 'a partire da €600/anno',  3),
  ('consulenza-fiscale',      'Consulenza Fiscale',         'Una domanda specifica, una risposta chiara.',                                                      30, 'a partire da €80',        4),
  ('contabilita-aziendale',   'Contabilità Aziendale',      'Tenuta libri, bilanci, adempimenti per SRL e ditte individuali.',                                  60, 'a partire da €200/mese',  5),
  ('successioni-donazioni',   'Successioni e Donazioni',    'Pratiche, dichiarazione di successione, voltura catastale.',                                       60, 'a partire da €300',       6),
  ('pianificazione-tributaria','Pianificazione Tributaria', 'Strategia annuale per ottimizzare carico fiscale e flussi di cassa.',                              60, 'a partire da €200',       7)
on conflict (slug) do nothing;

-- Default weekly availability (Mon–Fri 09:00–13:00 and 14:30–18:00)
insert into availability_rules (day_of_week, start_time, end_time) values
  (1, '09:00', '13:00'),
  (1, '14:30', '18:00'),
  (2, '09:00', '13:00'),
  (2, '14:30', '18:00'),
  (3, '09:00', '13:00'),
  (3, '14:30', '18:00'),
  (4, '09:00', '13:00'),
  (4, '14:30', '18:00'),
  (5, '09:00', '13:00'),
  (5, '14:30', '17:00')
on conflict do nothing;
