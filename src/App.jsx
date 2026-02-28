import { supabase } from './supabase'


import { useState, useEffect } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Mono:wght@300;400&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --ink: #1a0a0a; --cream: #faf5ee; --wine: #7b1f2e; --wine-light: #a83348;
    --gold: #c9a84c; --gold-light: #e8c96d; --gold-pale: rgba(201,168,76,0.12);
    --muted: #8a7060; --border: rgba(123,31,46,0.13);
    --green: #2d6a4f; --green-bg: rgba(45,106,79,0.1);
    --amber: #92600a; --amber-bg: rgba(146,96,10,0.1);
    --red-bg: rgba(123,31,46,0.08);
  }
  body { background: var(--cream); font-family: 'Cormorant Garamond', serif; color: var(--ink); }
  .app { min-height: 100vh; background: var(--cream);
    background-image: radial-gradient(ellipse at 15% 0%, rgba(123,31,46,0.07) 0%, transparent 55%),
      radial-gradient(ellipse at 85% 100%, rgba(201,168,76,0.07) 0%, transparent 55%); }
  .header { padding: 22px 36px 16px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
  .logo { display: flex; align-items: center; gap: 11px; }
  .logo-icon { width: 38px; height: 38px; background: var(--wine); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 17px; }
  .logo h1 { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--wine); }
  .logo p { font-size: 9px; color: var(--muted); font-family: 'DM Mono', monospace; letter-spacing: 1px; margin-top: 1px; }
  .nav { display: flex; gap: 3px; flex-wrap: wrap; }
  .nav-btn { padding: 6px 15px; border: 1px solid transparent; background: none;
    font-family: 'Cormorant Garamond', serif; font-size: 14px; color: var(--muted);
    cursor: pointer; border-radius: 40px; transition: all 0.2s; white-space: nowrap; }
  .nav-btn:hover { color: var(--wine); border-color: var(--border); }
  .nav-btn.active { background: var(--wine); color: white; border-color: var(--wine); }
  .main { max-width: 1100px; margin: 0 auto; padding: 32px 28px; }
  .stats-row { display: flex; gap: 12px; margin-bottom: 26px; flex-wrap: wrap; }
  .stat-card { background: white; border: 1px solid var(--border); border-radius: 10px; padding: 13px 18px; flex: 1; min-width: 100px; }
  .stat-value { font-family: 'Playfair Display', serif; font-size: 24px; color: var(--wine); }
  .stat-label { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.5px; text-transform: uppercase; margin-top: 2px; }
  .collection-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 22px; flex-wrap: wrap; gap: 10px; }
  .collection-title h2 { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 400; }
  .collection-title p { color: var(--muted); font-size: 13px; margin-top: 3px; }
  .add-btn { display: flex; align-items: center; gap: 7px; padding: 10px 20px;
    background: var(--wine); color: white; border: none; border-radius: 40px;
    font-family: 'Cormorant Garamond', serif; font-size: 15px; cursor: pointer; transition: all 0.2s; }
  .add-btn:hover { background: var(--wine-light); transform: translateY(-1px); }
  .filters { display: flex; gap: 7px; margin-bottom: 22px; flex-wrap: wrap; }
  .filter-chip { padding: 5px 13px; border: 1px solid var(--border); background: white;
    border-radius: 40px; font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted);
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.5px; }
  .filter-chip:hover, .filter-chip.active { background: var(--wine); color: white; border-color: var(--wine); }
  .wine-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)); gap: 16px; }
  .wine-card { background: white; border: 1px solid var(--border); border-radius: 12px; padding: 20px;
    cursor: pointer; transition: all 0.25s; position: relative; overflow: hidden; }
  .wine-card::before { content: ''; position: absolute; top: 0; left: 0; width: 3px; height: 100%;
    background: var(--wine); opacity: 0; transition: opacity 0.2s; }
  .wine-card:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(123,31,46,0.09); }
  .wine-card:hover::before { opacity: 1; }
  .wine-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 9px; }
  .wine-type-badge { font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: 1px;
    color: white; padding: 2px 8px; border-radius: 20px; text-transform: uppercase; }
  .badge-red { background: var(--wine); } .badge-white { background: #8a7040; }
  .badge-rosé { background: #c06070; } .badge-sparkling { background: #5a7a6a; }
  .wine-qty { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--muted); }
  .wine-name { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 700; margin-bottom: 2px; line-height: 1.3; }
  .wine-producer { font-size: 12px; color: var(--muted); margin-bottom: 9px; }
  .wine-meta { display: flex; gap: 12px; flex-wrap: wrap; }
  .wine-meta-label { font-family: 'DM Mono', monospace; font-size: 8px; color: var(--muted); letter-spacing: 0.5px; text-transform: uppercase; }
  .wine-meta-value { font-size: 12px; margin-top: 2px; }
  .wine-card-footer { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border);
    display: flex; justify-content: space-between; align-items: center; }
  .drink-window { font-size: 11px; color: var(--muted); }
  .drink-window span { color: var(--wine); font-weight: 500; }
  .ready-badge { font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: 0.5px; padding: 2px 8px; border-radius: 20px; }
  .ready-yes { background: var(--green-bg); color: var(--green); }
  .ready-soon { background: var(--amber-bg); color: var(--amber); }
  .ready-wait { background: var(--red-bg); color: var(--wine); }
  .has-notes { font-size: 9px; color: var(--gold); margin-top: 5px; font-family: 'DM Mono', monospace; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(26,10,10,0.55);
    backdrop-filter: blur(5px); display: flex; align-items: center; justify-content: center;
    z-index: 100; padding: 20px; animation: fadeIn 0.2s ease; }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  .modal { background: var(--cream); border-radius: 16px; padding: 30px; width: 100%; max-width: 500px;
    max-height: 90vh; overflow-y: auto; animation: slideUp 0.25s ease; border: 1px solid var(--border); }
  @keyframes slideUp { from { transform:translateY(20px); opacity:0; } to { transform:translateY(0); opacity:1; } }
  .modal h3 { font-family: 'Playfair Display', serif; font-size: 21px; margin-bottom: 18px; color: var(--wine); }
  .form-group { margin-bottom: 14px; }
  .form-label { display: block; font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.8px;
    color: var(--muted); text-transform: uppercase; margin-bottom: 5px; }
  .form-input, .form-select, .form-textarea { width: 100%; padding: 9px 12px; border: 1px solid var(--border);
    border-radius: 7px; background: white; font-family: 'Cormorant Garamond', serif;
    font-size: 15px; color: var(--ink); outline: none; transition: border-color 0.2s; }
  .form-textarea { resize: vertical; min-height: 72px; }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--wine); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .modal-actions { display: flex; gap: 9px; margin-top: 20px; }
  .btn-primary { flex: 1; padding: 11px; background: var(--wine); color: white; border: none;
    border-radius: 7px; font-family: 'Cormorant Garamond', serif; font-size: 15px; cursor: pointer; transition: background 0.2s; }
  .btn-primary:hover { background: var(--wine-light); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-secondary { padding: 11px 16px; background: none; color: var(--muted); border: 1px solid var(--border);
    border-radius: 7px; font-family: 'Cormorant Garamond', serif; font-size: 15px; cursor: pointer; transition: all 0.2s; }
  .btn-secondary:hover { border-color: var(--wine); color: var(--wine); }
  .btn-gold { padding: 9px 16px; background: var(--gold-pale); color: var(--amber); border: 1px solid rgba(201,168,76,0.3);
    border-radius: 6px; font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.5px;
    cursor: pointer; transition: all 0.2s; white-space: nowrap; }
  .btn-gold:hover { background: rgba(201,168,76,0.22); }
  .btn-gold:disabled { opacity: 0.45; cursor: not-allowed; }
  .auto-hint { display: flex; align-items: flex-start; gap: 9px; padding: 10px 13px;
    background: var(--gold-pale); border: 1px solid rgba(201,168,76,0.25); border-radius: 7px; margin-bottom: 14px; font-size: 13px; color: var(--amber); }
  .drawer-overlay { position: fixed; inset: 0; background: rgba(26,10,10,0.4);
    backdrop-filter: blur(3px); z-index: 90; display: flex; justify-content: flex-end; animation: fadeIn 0.2s; }
  .drawer { width: 100%; max-width: 440px; height: 100%; background: var(--cream);
    overflow-y: auto; padding: 28px 26px; animation: slideInR 0.3s ease; border-left: 1px solid var(--border); position: relative; }
  @keyframes slideInR { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .drawer-close { position: sticky; top: 0; float: right; background: none; border: none; font-size: 20px; cursor: pointer; color: var(--muted); z-index: 10; }
  .drawer-type { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 1px; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
  .drawer-name { font-family: 'Playfair Display', serif; font-size: 24px; margin-bottom: 3px; }
  .drawer-producer { font-size: 15px; color: var(--muted); margin-bottom: 18px; }
  .drawer-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 18px; }
  .drawer-meta-item { background: white; border: 1px solid var(--border); border-radius: 7px; padding: 10px 13px; }
  .notes-section { margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--border); }
  .notes-section h4 { font-family: 'Playfair Display', serif; font-size: 17px; margin-bottom: 12px; }
  .add-note-form { background: white; border: 1px solid var(--border); border-radius: 9px; padding: 15px; margin-bottom: 14px; }
  .add-note-form h5 { font-family: 'Playfair Display', serif; font-size: 14px; margin-bottom: 10px; }
  .rating-input { display: flex; gap: 5px; margin-bottom: 9px; }
  .star-btn { background: none; border: none; font-size: 19px; cursor: pointer; transition: transform 0.1s; line-height: 1; }
  .star-btn:hover { transform: scale(1.2); }
  .note-item { background: white; border: 1px solid var(--border); border-radius: 8px; padding: 13px; margin-bottom: 9px; }
  .note-header { display: flex; justify-content: space-between; margin-bottom: 5px; }
  .note-date { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); }
  .note-rating { color: var(--gold); font-size: 12px; }
  .note-text { font-size: 13px; line-height: 1.6; }
  .note-tags { display: flex; gap: 5px; margin-top: 7px; flex-wrap: wrap; }
  .note-tag { font-family: 'DM Mono', monospace; font-size: 8px; padding: 2px 7px; border-radius: 20px; background: var(--red-bg); color: var(--wine); letter-spacing: 0.5px; }
  .tonight-hero { text-align: center; padding: 36px 20px 24px; }
  .tonight-hero h2 { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 400; margin-bottom: 5px; }
  .tonight-hero p { font-size: 15px; color: var(--muted); }
  .prompt-area { max-width: 600px; margin: 0 auto 24px; background: white; border: 1px solid var(--border); border-radius: 13px; padding: 20px; }
  .prompt-label { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 7px; }
  .prompt-input { width: 100%; padding: 9px 0; border: none; border-bottom: 1px solid var(--border);
    background: none; font-family: 'Cormorant Garamond', serif; font-size: 16px; color: var(--ink); outline: none; resize: none; }
  .prompt-input::placeholder { color: var(--muted); }
  .prompt-tags { display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap; }
  .prompt-tag { padding: 4px 11px; border: 1px solid var(--border); border-radius: 40px;
    font-size: 12px; color: var(--muted); cursor: pointer; transition: all 0.2s; background: none; font-family: 'Cormorant Garamond', serif; }
  .prompt-tag:hover { border-color: var(--wine); color: var(--wine); }
  .ask-btn { width: 100%; margin-top: 12px; padding: 12px; background: var(--wine); color: white;
    border: none; border-radius: 7px; font-family: 'Cormorant Garamond', serif; font-size: 16px; cursor: pointer; transition: all 0.2s; }
  .ask-btn:hover { background: var(--wine-light); }
  .ask-btn:disabled { opacity: 0.55; cursor: not-allowed; }
  .recommendation { max-width: 600px; margin: 0 auto; animation: slideUp 0.3s ease; }
  .rec-header { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--gold); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px; }
  .rec-card { background: var(--ink); border-radius: 13px; padding: 26px; color: white; margin-bottom: 12px; }
  .rec-wine-name { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--gold-light); margin-bottom: 2px; }
  .rec-wine-sub { font-size: 13px; color: rgba(255,255,255,0.5); margin-bottom: 16px; }
  .rec-reason { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.85); border-top: 1px solid rgba(255,255,255,0.1); padding-top: 14px; }
  .rec-alts { background: white; border: 1px solid var(--border); border-radius: 9px; padding: 16px 20px; }
  .rec-alts h4 { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 9px; }
  .alt-item { display: flex; align-items: center; gap: 9px; padding: 6px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
  .alt-item:last-child { border-bottom: none; padding-bottom: 0; }
  .alt-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--wine); flex-shrink: 0; }
  .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 18px; flex-wrap: wrap; gap: 10px; }
  .section-title h2 { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 400; }
  .section-title p { color: var(--muted); font-size: 13px; margin-top: 3px; }
  .action-btn { display: flex; align-items: center; gap: 7px; padding: 10px 20px;
    background: var(--gold); color: var(--ink); border: none; border-radius: 40px;
    font-family: 'Cormorant Garamond', serif; font-size: 14px; cursor: pointer; transition: all 0.2s; font-weight: 600; }
  .action-btn:hover { background: var(--gold-light); }
  .action-btn:disabled { opacity: 0.55; cursor: not-allowed; }
  .discover-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; margin-top: 20px; }
  .discover-card { background: white; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; transition: all 0.25s; }
  .discover-card:hover { transform: translateY(-2px); box-shadow: 0 9px 28px rgba(123,31,46,0.1); }
  .discover-card-body { padding: 20px; }
  .discover-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 9px; }
  .discover-price { font-family: 'Playfair Display', serif; font-size: 19px; color: var(--green); }
  .discover-score { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--gold); background: var(--gold-pale); padding: 2px 7px; border-radius: 20px; }
  .discover-name { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; margin-bottom: 2px; }
  .discover-producer { font-size: 12px; color: var(--muted); margin-bottom: 10px; }
  .discover-why { font-size: 13px; line-height: 1.65; color: var(--ink); margin-bottom: 12px; }
  .discover-personal { display: flex; gap: 7px; align-items: flex-start; padding: 10px 12px; background: var(--gold-pale); border-radius: 8px; margin-bottom: 12px; }
  .discover-personal-icon { font-size: 14px; flex-shrink: 0; margin-top: 1px; }
  .discover-personal-text { font-size: 12px; color: var(--amber); line-height: 1.5; font-style: italic; }
  .discover-expand-btn { width: 100%; padding: 10px; background: none; border: none; border-top: 1px solid var(--border);
    font-family: 'DM Mono', monospace; font-size: 10px; color: var(--muted); cursor: pointer; transition: all 0.2s;
    letter-spacing: 0.5px; display: flex; align-items: center; justify-content: center; gap: 6px; }
  .discover-expand-btn:hover { background: var(--red-bg); color: var(--wine); }
  .discover-detail { padding: 16px 20px; background: var(--red-bg); border-top: 1px solid var(--border); animation: slideUp 0.2s ease; }
  .discover-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
  .discover-detail-item { }
  .discover-detail-label { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 2px; }
  .discover-detail-val { font-size: 13px; color: var(--ink); }
  .discover-pairings { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 8px; }
  .discover-pairing-tag { font-family: 'DM Mono', monospace; font-size: 9px; padding: 2px 8px; border-radius: 20px; background: white; border: 1px solid var(--border); color: var(--muted); }
  .disc-filter-panel { background: white; border: 1px solid var(--border); border-radius: 12px; padding: 18px 20px; margin-bottom: 20px; }
  .disc-filter-panel h4 { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 12px; }
  .disc-filter-row { display: flex; gap: 20px; flex-wrap: wrap; }
  .disc-filter-group { display: flex; flex-direction: column; gap: 6px; }
  .disc-filter-label { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.5px; text-transform: uppercase; }
  .disc-filter-chips { display: flex; gap: 5px; flex-wrap: wrap; }
  .disc-chip { padding: 4px 11px; border: 1px solid var(--border); background: none; border-radius: 40px;
    font-family: 'Cormorant Garamond', serif; font-size: 13px; color: var(--muted); cursor: pointer; transition: all 0.18s; }
  .disc-chip:hover { border-color: var(--wine); color: var(--wine); }
  .disc-chip.active { background: var(--wine); color: white; border-color: var(--wine); }
  .portfolio-hero { background: var(--ink); border-radius: 15px; padding: 28px; margin-bottom: 20px; color: white; }
  .portfolio-hero h2 { font-family: 'Playfair Display', serif; font-size: 24px; color: var(--gold-light); margin-bottom: 5px; }
  .portfolio-hero p { font-size: 14px; color: rgba(255,255,255,0.55); margin-bottom: 20px; }
  .portfolio-total { display: flex; gap: 24px; flex-wrap: wrap; }
  .port-stat-val { font-family: 'Playfair Display', serif; font-size: 28px; color: white; }
  .port-stat-label { font-family: 'DM Mono', monospace; font-size: 9px; color: rgba(255,255,255,0.4); letter-spacing: 0.5px; text-transform: uppercase; margin-top: 2px; }
  .port-change-green { color: #6fcf97; font-size: 13px; margin-top: 3px; }
  .portfolio-table { background: white; border: 1px solid var(--border); border-radius: 11px; overflow: hidden; }
  .port-table-header { display: grid; grid-template-columns: 2fr 0.6fr 0.8fr 0.8fr 0.8fr; gap: 6px; padding: 10px 18px;
    background: var(--red-bg); border-bottom: 1px solid var(--border); }
  .port-table-header span { font-family: 'DM Mono', monospace; font-size: 8px; color: var(--muted); letter-spacing: 0.5px; text-transform: uppercase; }
  .port-row { display: grid; grid-template-columns: 2fr 0.6fr 0.8fr 0.8fr 0.8fr; gap: 6px; padding: 12px 18px;
    border-bottom: 1px solid var(--border); align-items: center; }
  .port-row:last-child { border-bottom: none; }
  .port-wine-name { font-family: 'Playfair Display', serif; font-size: 14px; }
  .port-wine-sub { font-size: 11px; color: var(--muted); margin-top: 1px; }
  .port-val { font-size: 13px; }
  .change-pos { font-size: 12px; color: var(--green); font-family: 'DM Mono', monospace; }
  .change-neg { font-size: 12px; color: var(--wine); font-family: 'DM Mono', monospace; }
  .change-neu { font-size: 12px; color: var(--muted); font-family: 'DM Mono', monospace; }
  .portfolio-insight { background: white; border: 1px solid var(--border); border-radius: 11px; padding: 22px; margin-top: 16px; }
  .portfolio-insight h4 { font-family: 'Playfair Display', serif; font-size: 17px; margin-bottom: 12px; }
  .portfolio-insight p { font-size: 14px; line-height: 1.75; color: var(--ink); }
  .price-tool { margin-top: 28px; }
  .price-tool-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 18px; flex-wrap: wrap; gap: 10px; }
  .price-tool-header h3 { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 400; }
  .price-search { padding: 9px 14px; border: 1px solid var(--border); border-radius: 40px; background: white;
    font-family: 'Cormorant Garamond', serif; font-size: 15px; color: var(--ink); outline: none; width: 220px; transition: border-color 0.2s; }
  .price-search:focus { border-color: var(--wine); }
  .price-sort-row { display: flex; gap: 7px; margin-bottom: 16px; flex-wrap: wrap; }
  .sort-chip { padding: 4px 12px; border: 1px solid var(--border); background: white;
    border-radius: 40px; font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted);
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.4px; }
  .sort-chip.active { background: var(--ink); color: white; border-color: var(--ink); }
  .price-card { background: white; border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 12px; transition: all 0.2s; }
  .price-card:hover { box-shadow: 0 6px 20px rgba(123,31,46,0.08); }
  .price-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
  .price-card-name { flex: 1; }
  .price-card-name h4 { font-family: 'Playfair Display', serif; font-size: 17px; margin-bottom: 2px; }
  .price-card-name p { font-size: 12px; color: var(--muted); }
  .price-pill { font-family: 'DM Mono', monospace; font-size: 12px; padding: 5px 13px; border-radius: 40px; font-weight: 400; white-space: nowrap; margin-left: 12px; }
  .pill-up { background: var(--green-bg); color: var(--green); }
  .pill-down { background: var(--red-bg); color: var(--wine); }
  .pill-flat { background: rgba(138,112,96,0.1); color: var(--muted); }
  .price-cols { display: grid; grid-template-columns: 1fr 1px 1fr; gap: 0; }
  .price-col { padding: 16px 20px; }
  .price-col-divider { background: var(--border); }
  .price-col-paid { background: rgba(138,112,96,0.05); border-radius: 10px 0 0 10px; border: 1px solid var(--border); border-right: none; }
  .price-col-now { border-radius: 0 10px 10px 0; border: 1px solid var(--border); border-left: none; }
  .price-col-now-up { background: rgba(45,106,79,0.04); }
  .price-col-now-down { background: rgba(123,31,46,0.04); }
  .price-col-label { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
  .price-col-amount { font-family: 'Playfair Display', serif; font-size: 28px; line-height: 1; margin-bottom: 4px; }
  .price-col-total { font-size: 12px; color: var(--muted); margin-bottom: 8px; }
  .price-col-change { display: inline-flex; align-items: center; gap: 5px; font-family: 'DM Mono', monospace; font-size: 12px; padding: 3px 10px; border-radius: 20px; }
  .change-up { background: var(--green-bg); color: var(--green); }
  .change-down { background: var(--red-bg); color: var(--wine); }
  .change-flat { background: rgba(138,112,96,0.1); color: var(--muted); }
  .price-col-note { font-size: 11px; color: var(--muted); margin-top: 8px; line-height: 1.5; font-style: italic; }
  .gain-pos { color: var(--green); }
  .gain-neg { color: var(--wine); }
  .gain-flat { color: var(--muted); }
  .price-total-banner { background: var(--ink); border-radius: 12px; padding: 22px 26px; margin-bottom: 20px; display: flex; gap: 28px; flex-wrap: wrap; align-items: center; }
  .ptb-item { }
  .ptb-label { font-family: 'DM Mono', monospace; font-size: 9px; color: rgba(255,255,255,0.4); letter-spacing: 0.5px; text-transform: uppercase; }
  .ptb-val { font-family: 'Playfair Display', serif; font-size: 26px; color: white; margin-top: 2px; }
  .ptb-gain { font-family: 'Playfair Display', serif; font-size: 26px; color: #6fcf97; margin-top: 2px; }
  .ptb-divider { width: 1px; background: rgba(255,255,255,0.12); align-self: stretch; }
  .no-prices-hint { background: var(--gold-pale); border: 1px solid rgba(201,168,76,0.25); border-radius: 10px; padding: 14px 18px; margin-bottom: 18px; font-size: 13px; color: var(--amber); display: flex; gap: 9px; align-items: flex-start; }
  .loading-state { text-align: center; padding: 36px; color: var(--muted); }
  .loading-dots span { display: inline-block; width: 6px; height: 6px; border-radius: 50%;
    background: var(--wine); margin: 0 2px; animation: bounce 1.2s ease-in-out infinite; }
  .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes bounce { 0%,80%,100% { transform:scale(0.6); opacity:0.4; } 40% { transform:scale(1); opacity:1; } }
  .loading-text { margin-top: 12px; font-family: 'Cormorant Garamond', serif; font-size: 15px; font-style: italic; }
  .empty-state { text-align: center; padding: 56px 28px; color: var(--muted); }
  .empty-state .icon { font-size: 40px; margin-bottom: 12px; opacity: 0.4; }
  .empty-state h3 { font-family: 'Playfair Display', serif; font-size: 19px; color: var(--ink); margin-bottom: 6px; }
  .drink-one-btn { display: flex; align-items: center; gap: 5px; padding: 6px 13px;
    background: none; border: 1px solid var(--border); border-radius: 40px;
    font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted);
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.4px; margin-top: 10px; width: 100%; justify-content: center; }
  .drink-one-btn:hover { background: var(--wine); color: white; border-color: var(--wine); }
  .drunk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)); gap: 16px; }
  .drunk-card { background: white; border: 1px solid var(--border); border-radius: 12px; padding: 20px; opacity: 0.75; position: relative; }
  .drunk-card::after { content: '🍷'; position: absolute; top: 14px; right: 14px; font-size: 16px; opacity: 0.4; }
  .drunk-badge { font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: 0.5px; padding: 2px 8px; border-radius: 20px; background: var(--green-bg); color: var(--green); }
  .drunk-date { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); margin-top: 5px; }
  .tab-row { display: flex; gap: 6px; margin-bottom: 22px; }
  .tab-btn { padding: 6px 16px; border: 1px solid var(--border); background: white;
    border-radius: 40px; font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted);
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.5px; }
  .tab-btn.active { background: var(--ink); color: white; border-color: var(--ink); }
  .confirm-overlay { position: fixed; inset: 0; background: rgba(26,10,10,0.5); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; z-index: 200; padding: 20px; animation: fadeIn 0.15s; }
  .confirm-box { background: var(--cream); border-radius: 14px; padding: 28px; max-width: 340px; width: 100%;
    border: 1px solid var(--border); text-align: center; animation: slideUp 0.2s ease; }
  .confirm-box .icon { font-size: 36px; margin-bottom: 12px; }
  .confirm-box h4 { font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 6px; }
  .confirm-box p { font-size: 13px; color: var(--muted); margin-bottom: 20px; line-height: 1.5; }
  .confirm-actions { display: flex; gap: 9px; }
  .btn-drink { flex: 1; padding: 11px; background: var(--wine); color: white; border: none;
    border-radius: 7px; font-family: 'Cormorant Garamond', serif; font-size: 15px; cursor: pointer; }
  .btn-drink:hover { background: var(--wine-light); }
  @media (max-width: 560px) {
    .header { padding: 14px 16px; } .main { padding: 20px 14px; }
    .port-table-header, .port-row { grid-template-columns: 2fr 0.6fr 0.8fr; }
    .port-table-header span:nth-child(4), .port-table-header span:nth-child(5),
    .port-row > *:nth-child(4), .port-row > *:nth-child(5) { display: none; }
    .drawer { max-width: 100%; } .form-row { grid-template-columns: 1fr; }
  }
`;

const INITIAL_WINES = [
  { id: 1, name: "Château Margaux", producer: "Château Margaux", type: "Red", vintage: 2018, region: "Bordeaux, France", varietal: "Cabernet Sauvignon blend", qty: 6, location: "Rack A", drinkFrom: 2025, drinkUntil: 2040, purchasePrice: 650, notes: [] },
  { id: 2, name: "Cloudy Bay Sauvignon Blanc", producer: "Cloudy Bay", type: "White", vintage: 2022, region: "Marlborough, NZ", varietal: "Sauvignon Blanc", qty: 12, location: "Rack B", drinkFrom: 2023, drinkUntil: 2026, purchasePrice: 28, notes: [{ id: 1, date: "2025-06-14", rating: 4, text: "Bright and zesty with passionfruit and citrus. Perfect with oysters.", tags: ["zesty","citrus","fresh"] }] },
  { id: 3, name: "La Crema Pinot Noir", producer: "La Crema", type: "Red", vintage: 2020, region: "Sonoma Coast, CA", varietal: "Pinot Noir", qty: 4, location: "Rack A", drinkFrom: 2023, drinkUntil: 2028, purchasePrice: 35, notes: [] },
  { id: 4, name: "Whispering Angel", producer: "Château d'Esclans", type: "Rosé", vintage: 2023, region: "Provence, France", varietal: "Grenache blend", qty: 8, location: "Fridge", drinkFrom: 2024, drinkUntil: 2026, purchasePrice: 26, notes: [] },
  { id: 5, name: "Ruinart Blanc de Blancs", producer: "Ruinart", type: "Sparkling", vintage: 2019, region: "Champagne, France", varietal: "Chardonnay", qty: 3, location: "Fridge", drinkFrom: 2022, drinkUntil: 2030, purchasePrice: 120, notes: [] },
  { id: 6, name: "Stag's Leap Cabernet", producer: "Stag's Leap Wine Cellars", type: "Red", vintage: 2019, region: "Napa Valley, CA", varietal: "Cabernet Sauvignon", qty: 2, location: "Rack C", drinkFrom: 2024, drinkUntil: 2035, purchasePrice: 85, notes: [] },
];

const SUGGESTIONS = ["Grilling steaks tonight 🥩", "Date night, romantic 💕", "Seafood pasta 🍝", "Something easy & delicious", "Celebrating 🥂", "Pizza with friends 🍕"];

function getReadyStatus(w) {
  const y = 2026;
  if (y >= w.drinkFrom && y <= w.drinkUntil) return "Ready";
  if (w.drinkFrom - y <= 2) return "Almost";
  return "Wait";
}
function getBadge(t) { return { Red:"badge-red", White:"badge-white", "Rosé":"badge-rosé", Sparkling:"badge-sparkling" }[t] || "badge-red"; }
function fmt(n) { return n >= 1000 ? `$${(n/1000).toFixed(1)}k` : `$${n.toLocaleString()}`; }

async function callClaude(prompt, maxTokens = 1500) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: maxTokens, messages: [{ role: "user", content: prompt }] })
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API ${res.status}: ${err.slice(0,200)}`);
  }
  const d = await res.json();
  if (d.error) throw new Error(d.error.message);
  const raw = d.content.map(i => i.type === "text" ? i.text : "").join("").trim();
  // Strip any markdown fences
  const clean = raw.replace(/^```[a-z]*\n?/i, "").replace(/\n?```$/i, "").trim();
  return clean;
}

function extractJSON(txt) {
  // Try direct parse first
  try { return JSON.parse(txt); } catch(_) {}
  // Try to find a JSON array [...] 
  const arrMatch = txt.match(/\[\s*[\s\S]*\]/);
  if (arrMatch) { try { return JSON.parse(arrMatch[0]); } catch(_) {} }
  // Try to find a JSON object {...}
  const objMatch = txt.match(/\{[\s\S]*\}/);
  if (objMatch) { try { return JSON.parse(objMatch[0]); } catch(_) {} }
  throw new Error("No valid JSON found in: " + txt.slice(0, 300));
}

export default function WineApp() {
  const [view, setView] = useState("collection");
  const [wines, setWines] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [rec, setRec] = useState(null);
  const [discovers, setDiscovers] = useState([]);
  const [discLoading, setDiscLoading] = useState(false);
  const [discFilters, setDiscFilters] = useState({ type: "Any", budget: "Any", style: "Any" });
  const [expandedDiscover, setExpandedDiscover] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [portLoading, setPortLoading] = useState(false);
  const [portInsight, setPortInsight] = useState(null);
  const [priceData, setPriceData] = useState({});
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceError, setPriceError] = useState(null);
  const [priceSearch, setPriceSearch] = useState("");
  const [priceSort, setPriceSort] = useState("gain-desc");
  const [autoLoading, setAutoLoading] = useState(false);
  const [newNote, setNewNote] = useState({ text: "", rating: 0, tags: "" });
  const [drunkLog, setDrunkLog] = useState([]);
  const [collTab, setCollTab] = useState("cellar");
  const [confirmDrink, setConfirmDrink] = useState(null);
  const [form, setForm] = useState({ name:"", producer:"", type:"Red", vintage:"", region:"", varietal:"", qty:1, location:"", drinkFrom:"", drinkUntil:"", purchasePrice:"" });
  useEffect(() => {
    const loadWines = async () => {
      const { data, error } = await supabase
        .from('wines')
        .select('*');
      if (error) { console.error(error); return; }
      const mapped = data.map(w => ({
        ...w,
        drinkFrom: w.drink_from,
        drinkUntil: w.drink_until,
        purchasePrice: w.purchase_price,
        notes: []
      }));
      setWines(mapped);
    };
    loadWines();
  }, []);

const filtered = filter === "All" ? wines : wines.filter(w => w.type === filter);
  const stats = {
    total: wines.reduce((a,w) => a+w.qty, 0),
    unique: wines.length,
    ready: wines.filter(w => getReadyStatus(w) === "Ready").length,
    value: wines.reduce((a,w) => a + w.qty*(w.purchasePrice||0), 0),
  };

  const autoFill = () => {
    if (!form.name.trim()) return;
    setAutoLoading(true);
    const n = form.name.toLowerCase();

    // Known wine database for auto-fill
    const knownWines = [
      { match: ["margaux"], producer:"Château Margaux", type:"Red", vintage:2018, region:"Bordeaux, France", varietal:"Cabernet Sauvignon blend", drinkFrom:2025, drinkUntil:2045, purchasePrice:650 },
      { match: ["pichon baron","pichon-baron"], producer:"Château Pichon Baron", type:"Red", vintage:2019, region:"Pauillac, Bordeaux", varietal:"Cabernet Sauvignon", drinkFrom:2026, drinkUntil:2042, purchasePrice:110 },
      { match: ["opus one","opus-one"], producer:"Opus One Winery", type:"Red", vintage:2019, region:"Napa Valley, CA", varietal:"Cabernet Sauvignon blend", drinkFrom:2025, drinkUntil:2045, purchasePrice:420 },
      { match: ["cloudy bay"], producer:"Cloudy Bay", type:"White", vintage:2023, region:"Marlborough, NZ", varietal:"Sauvignon Blanc", drinkFrom:2024, drinkUntil:2026, purchasePrice:28 },
      { match: ["whispering angel"], producer:"Château d'Esclans", type:"Rosé", vintage:2023, region:"Provence, France", varietal:"Grenache blend", drinkFrom:2024, drinkUntil:2026, purchasePrice:26 },
      { match: ["ruinart blanc de blancs","ruinart"], producer:"Ruinart", type:"Sparkling", vintage:2016, region:"Champagne, France", varietal:"Chardonnay", drinkFrom:2022, drinkUntil:2032, purchasePrice:120 },
      { match: ["stag's leap","stags leap","stagsleap"], producer:"Stag's Leap Wine Cellars", type:"Red", vintage:2019, region:"Napa Valley, CA", varietal:"Cabernet Sauvignon", drinkFrom:2024, drinkUntil:2036, purchasePrice:85 },
      { match: ["la crema"], producer:"La Crema", type:"Red", vintage:2021, region:"Sonoma Coast, CA", varietal:"Pinot Noir", drinkFrom:2024, drinkUntil:2030, purchasePrice:35 },
      { match: ["tignanello"], producer:"Antinori", type:"Red", vintage:2019, region:"Tuscany, Italy", varietal:"Sangiovese blend", drinkFrom:2025, drinkUntil:2038, purchasePrice:95 },
      { match: ["billecart","billecart-salmon"], producer:"Billecart-Salmon", type:"Sparkling", vintage:2014, region:"Champagne, France", varietal:"Chardonnay", drinkFrom:2022, drinkUntil:2035, purchasePrice:95 },
      { match: ["caymus"], producer:"Caymus Vineyards", type:"Red", vintage:2021, region:"Napa Valley, CA", varietal:"Cabernet Sauvignon", drinkFrom:2024, drinkUntil:2034, purchasePrice:90 },
      { match: ["dom perignon","dom pérignon"], producer:"Moët & Chandon", type:"Sparkling", vintage:2013, region:"Champagne, France", varietal:"Chardonnay/Pinot Noir", drinkFrom:2023, drinkUntil:2040, purchasePrice:250 },
      { match: ["veuve clicquot","veuve"], producer:"Veuve Clicquot", type:"Sparkling", vintage:2012, region:"Champagne, France", varietal:"Pinot Noir blend", drinkFrom:2022, drinkUntil:2032, purchasePrice:75 },
      { match: ["screaming eagle"], producer:"Screaming Eagle", type:"Red", vintage:2019, region:"Oakville, Napa Valley", varietal:"Cabernet Sauvignon", drinkFrom:2027, drinkUntil:2050, purchasePrice:3500 },
      { match: ["penfolds grange","grange"], producer:"Penfolds", type:"Red", vintage:2018, region:"South Australia", varietal:"Shiraz", drinkFrom:2028, drinkUntil:2050, purchasePrice:850 },
      { match: ["sassicaia"], producer:"Tenuta San Guido", type:"Red", vintage:2019, region:"Bolgheri, Tuscany", varietal:"Cabernet Sauvignon", drinkFrom:2025, drinkUntil:2040, purchasePrice:200 },
      { match: ["ornellaia"], producer:"Tenuta dell'Ornellaia", type:"Red", vintage:2019, region:"Bolgheri, Tuscany", varietal:"Cabernet Sauvignon blend", drinkFrom:2025, drinkUntil:2042, purchasePrice:185 },
    ];

    // Fallback: guess from keywords
    const guessFromKeywords = () => {
      let type = "Red", region = "", varietal = "", producer = form.name, purchasePrice = 45;
      if (n.includes("blanc") || n.includes("chardonnay") || n.includes("sauvignon") || n.includes("riesling") || n.includes("pinot gri")) { type = "White"; varietal = "Chardonnay"; }
      if (n.includes("champagne") || n.includes("prosecco") || n.includes("cava") || n.includes("sparkling") || n.includes("crémant")) { type = "Sparkling"; region = "Champagne, France"; }
      if (n.includes("rosé") || n.includes("rose")) { type = "Rosé"; region = "Provence, France"; }
      if (n.includes("bordeaux") || n.includes("château") || n.includes("chateau")) { region = "Bordeaux, France"; varietal = "Cabernet Sauvignon blend"; purchasePrice = 60; }
      if (n.includes("burgundy") || n.includes("bourgogne") || n.includes("domaine")) { region = "Burgundy, France"; varietal = "Pinot Noir"; purchasePrice = 80; }
      if (n.includes("napa")) { region = "Napa Valley, CA"; varietal = "Cabernet Sauvignon"; purchasePrice = 75; }
      if (n.includes("tuscany") || n.includes("toscana") || n.includes("chianti")) { region = "Tuscany, Italy"; varietal = "Sangiovese"; purchasePrice = 50; }
      if (n.includes("rioja")) { region = "Rioja, Spain"; varietal = "Tempranillo"; purchasePrice = 35; }
      const yr = 2021;
      return { producer, type, vintage: yr, region, varietal, drinkFrom: yr+2, drinkUntil: yr+8, purchasePrice };
    };

    const match = knownWines.find(w => w.match.some(m => n.includes(m)));
    const data = match || guessFromKeywords();
    const { match: _, ...clean } = data;

    setTimeout(() => {
      setForm(f => ({ ...f, ...clean, vintage:String(clean.vintage), drinkFrom:String(clean.drinkFrom), drinkUntil:String(clean.drinkUntil), purchasePrice:String(clean.purchasePrice), qty:f.qty, location:f.location }));
      setAutoLoading(false);
    }, 500);
  };

  const addWine = async () => {
    if (!form.name) return;
    const newWine = {
      name: form.name,
      producer: form.producer,
      type: form.type,
      vintage: +form.vintage,
      region: form.region,
      varietal: form.varietal,
      qty: +form.qty,
      location: form.location,
      drink_from: +form.drinkFrom,
      drink_until: +form.drinkUntil,
      purchase_price: +form.purchasePrice,
    };
    const { data, error } = await supabase
      .from('wines')
      .insert([newWine])
      .select();
    if (error) { console.error(error); return; }
    setWines(ws => [{ ...newWine, id: data[0].id, drinkFrom: +form.drinkFrom, drinkUntil: +form.drinkUntil, purchasePrice: +form.purchasePrice, notes:[] }, ...ws]);
    setShowAdd(false);
    setForm({ name:"", producer:"", type:"Red", vintage:"", region:"", varietal:"", qty:1, location:"", drinkFrom:"", drinkUntil:"", purchasePrice:"" });
  };

  const addNote = (wineId) => {
    if (!newNote.text.trim()) return;
    const note = { id:Date.now(), date:new Date().toISOString().slice(0,10), rating:newNote.rating, text:newNote.text, tags:newNote.tags.split(",").map(t=>t.trim()).filter(Boolean) };
    const update = ws => ws.map(w => w.id===wineId ? { ...w, notes:[note,...w.notes] } : w);
    setWines(update);
    setSelected(s => s && s.id===wineId ? { ...s, notes:[note,...s.notes] } : s);
    setNewNote({ text:"", rating:0, tags:"" });
  };

  const drinkOne = (wine) => {
    const today = new Date().toISOString().slice(0, 10);
    if (wine.qty <= 1) {
      // Last bottle — move to drunk log
      setDrunkLog(log => [{ ...wine, qty: 1, drunkOn: today, drunkId: Date.now() }, ...log]);
      setWines(ws => ws.filter(w => w.id !== wine.id));
    } else {
      setWines(ws => ws.map(w => w.id === wine.id ? { ...w, qty: w.qty - 1 } : w));
      setDrunkLog(log => [{ ...wine, qty: 1, drunkOn: today, drunkId: Date.now() }, ...log]);
    }
    setConfirmDrink(null);
    if (selected?.id === wine.id) setSelected(s => s ? { ...s, qty: Math.max(0, s.qty - 1) } : null);
  };

  // Built-in market estimates based on wine knowledge (no API needed)
  const fetchPrices = () => {
    setPriceLoading(true);
    setPriceError(null);
    const winesWithPrice = wines.filter(w => w.purchasePrice > 0);
    if (!winesWithPrice.length) {
      setPriceLoading(false);
      setPriceError("No wines with a purchase price found. Add purchase prices first.");
      return;
    }

    // Estimate appreciation based on wine type, region, age, and known market trends
    const estimatePrice = (w) => {
      const age = 2026 - w.vintage;
      let multiplier = 1.0;
      let trend = "flat";
      let note = "";

      const name = w.name.toLowerCase();
      const region = (w.region || "").toLowerCase();

      // Fine Bordeaux / top châteaux appreciate significantly
      if (name.includes("margaux") || name.includes("latour") || name.includes("petrus") || name.includes("mouton")) {
        multiplier = 1.0 + (age * 0.06); trend = "up";
        note = "Grand Cru Classé Bordeaux consistently appreciates 5-8% annually with age.";
      }
      // Napa Cult / top Cab
      else if (region.includes("napa") && (w.type === "Red") && w.purchasePrice > 60) {
        multiplier = 1.0 + (age * 0.04); trend = "up";
        note = "Premium Napa Cabernet has seen strong demand from collectors since 2020.";
      }
      // Champagne prestige cuvées
      else if (region.includes("champagne") && w.purchasePrice > 80) {
        multiplier = 1.0 + (age * 0.035); trend = "up";
        note = "Prestige Champagne values have risen sharply amid global supply constraints.";
      }
      // Burgundy / Pinot Noir fine
      else if ((region.includes("burgundy") || region.includes("bourgogne")) && w.purchasePrice > 50) {
        multiplier = 1.0 + (age * 0.055); trend = "up";
        note = "Burgundy remains one of the strongest appreciating wine regions globally.";
      }
      // Sonoma / Oregon Pinot
      else if ((region.includes("sonoma") || region.includes("oregon")) && w.type === "Red") {
        multiplier = 0.95 + (age * 0.015); trend = age > 4 ? "up" : "flat";
        note = "West Coast Pinot Noir holds value well but appreciates modestly over time.";
      }
      // Provence Rosé — drinks young, depreciates
      else if (region.includes("provence") || w.type === "Rosé") {
        multiplier = Math.max(0.75, 1.0 - (age * 0.08)); trend = "down";
        note = "Rosé is meant to be drunk young — value decreases after 2-3 years.";
      }
      // NZ / everyday whites — slightly down with age
      else if (region.includes("marlborough") || region.includes("new zealand")) {
        multiplier = Math.max(0.8, 1.0 - (age * 0.06)); trend = "down";
        note = "Fresh NZ Sauvignon Blanc is best drunk young and loses value with age.";
      }
      // Spanish / Italian — steady
      else if (region.includes("spain") || region.includes("italy") || region.includes("rioja") || region.includes("tuscany")) {
        multiplier = 1.0 + (age * 0.025); trend = age > 3 ? "up" : "flat";
        note = "Spanish and Italian fine wines offer good value appreciation over time.";
      }
      // Generic fallback
      else {
        multiplier = 1.0 + (age * 0.01);
        trend = "flat";
        note = "Estimated based on general wine market trends for this style and region.";
      }

      const currentPrice = Math.round(w.purchasePrice * multiplier);
      return { currentPrice, trend, note };
    };

    // Simulate slight loading delay for UX
    setTimeout(() => {
      const map = {};
      winesWithPrice.forEach(w => { map[w.id] = estimatePrice(w); });
      setPriceData(map);
      setPriceLoading(false);
    }, 800);
  };

  const getRecommendation = () => {
    if (!prompt.trim() || !wines.length) return;
    setLoading(true); setRec(null);

    const p = prompt.toLowerCase();
    const isSteak = p.includes("steak") || p.includes("grill") || p.includes("beef") || p.includes("lamb") || p.includes("bbq");
    const isSeafood = p.includes("fish") || p.includes("seafood") || p.includes("oyster") || p.includes("salmon") || p.includes("prawn") || p.includes("lobster");
    const isPasta = p.includes("pasta") || p.includes("italian") || p.includes("pizza");
    const isCelebration = p.includes("celebrat") || p.includes("special") || p.includes("anniversary") || p.includes("birthday") || p.includes("champagne") || p.includes("🥂");
    const isRomantic = p.includes("romantic") || p.includes("date") || p.includes("💕");
    const isEasy = p.includes("easy") || p.includes("casual") || p.includes("relax") || p.includes("friends") || p.includes("pizza");
    const isSummer = p.includes("summer") || p.includes("patio") || p.includes("warm") || p.includes("sun") || p.includes("beach");

    const readyWines = wines.filter(w => getReadyStatus(w) === "Ready");
    const reds = readyWines.filter(w => w.type === "Red");
    const whites = readyWines.filter(w => w.type === "White");
    const sparkling = readyWines.filter(w => w.type === "Sparkling");
    const rosé = readyWines.filter(w => w.type === "Rosé");
    const pool = readyWines.length > 0 ? readyWines : wines;

    const byRegion = (list, keyword) => list.find(w => (w.region||"").toLowerCase().includes(keyword));
    const byType = (list) => list.length > 0 ? list[0] : null;
    const premium = (list) => [...list].sort((a,b) => (b.purchasePrice||0)-(a.purchasePrice||0))[0];

    let primary = null;
    let reason = "";
    let alts = [];

    if (isCelebration) {
      primary = byType(sparkling) || premium(pool);
      reason = `${primary?.name} is the perfect choice for a celebration — ${primary?.type === "Sparkling" ? "bubbles make every occasion feel special, and this bottle has the elegance to match the moment" : "this is one of your finest bottles, worthy of a special occasion"}.`;
      alts = [...reds.slice(0,1), ...whites.slice(0,1)].filter(w => w.id !== primary?.id).map(w => w.name).slice(0,2);
    } else if (isSteak) {
      primary = byRegion(reds, "napa") || byRegion(reds, "bordeaux") || byRegion(reds, "cabernet") || premium(reds) || reds[0];
      reason = `A bold red like ${primary?.name} is the classic pairing for grilled meat — the tannins cut through the fat beautifully, and the fruit character complements the char from the grill.`;
      alts = reds.filter(w => w.id !== primary?.id).slice(0,2).map(w => w.name);
    } else if (isSeafood) {
      primary = byType(whites) || byType(sparkling) || byType(rosé);
      reason = `${primary?.name} is a natural match for seafood — ${primary?.type === "White" ? "crisp acidity and freshness complement delicate fish and shellfish without overpowering them" : "the effervescence and minerality cleanse the palate between bites"}.`;
      alts = [...whites.filter(w => w.id !== primary?.id), ...sparkling.filter(w => w.id !== primary?.id)].slice(0,2).map(w => w.name);
    } else if (isPasta) {
      primary = byRegion(reds, "italy") || byRegion(reds, "sonoma") || reds[0] || whites[0];
      reason = `${primary?.name} pairs wonderfully with pasta — medium body and good acidity make it food-friendly without dominating the dish. A classic table wine choice.`;
      alts = [...reds.filter(w => w.id !== primary?.id).slice(0,1), ...whites.filter(w => w.id !== primary?.id).slice(0,1)].map(w => w.name);
    } else if (isRomantic) {
      primary = byRegion(readyWines, "bordeaux") || byRegion(readyWines, "burgundy") || premium(reds) || byType(sparkling);
      reason = `${primary?.name} sets the perfect mood for a romantic evening — ${primary?.type === "Red" ? "its elegance and complexity reward slow sipping and conversation" : "nothing says romance like fine bubbles"}.`;
      alts = [...sparkling.slice(0,1), ...reds.slice(0,1)].filter(w => w.id !== primary?.id).map(w => w.name).slice(0,2);
    } else if (isSummer || rosé.length > 0 && isEasy) {
      primary = byType(rosé) || byType(whites) || byType(sparkling);
      reason = `${primary?.name} is exactly what you want on a warm evening — ${primary?.type === "Rosé" ? "Provence rosé is light, refreshing, and endlessly drinkable in the sun" : "crisp and refreshing with great versatility"}.`;
      alts = [...whites.filter(w => w.id !== primary?.id), ...rosé.filter(w => w.id !== primary?.id)].slice(0,2).map(w => w.name);
    } else {
      // Default — pick most accessible ready wine
      primary = pool[Math.floor(Math.random() * Math.min(pool.length, 3))];
      reason = `${primary?.name} is a great choice tonight — it's in its ideal drinking window and will show beautifully right now. Pour it an hour before drinking to let it open up.`;
      alts = pool.filter(w => w.id !== primary?.id).slice(0,2).map(w => w.name);
    }

    if (!primary) primary = wines[0];

    setTimeout(() => {
      setRec({ primary: { name: primary.name, reason }, alternatives: alts.filter(Boolean) });
      setLoading(false);
    }, 600);
  };

  const getDiscovers = (overrideFilters) => {
    setDiscLoading(true); setDiscovers([]);
    const filters = overrideFilters || discFilters;

    // Analyse collection to personalise picks
    const types = wines.map(w => w.type);
    const regions = wines.map(w => (w.region || "").toLowerCase());
    const avgPrice = wines.length ? Math.round(wines.reduce((a,w) => a + (w.purchasePrice||0), 0) / wines.length) : 40;
    const likesRed = types.filter(t => t==="Red").length >= types.filter(t => t==="White").length;
    const hasBordeaux = regions.some(r => r.includes("bordeaux"));
    const hasNapa = regions.some(r => r.includes("napa"));
    const hasBurgundy = regions.some(r => r.includes("burgundy"));
    const hasChampagne = regions.some(r => r.includes("champagne"));
    const hasProvence = regions.some(r => r.includes("provence"));
    const hasNZ = regions.some(r => r.includes("marlborough") || r.includes("new zealand"));

    const allPicks = [
      { name:"Château Figeac", producer:"Château Figeac", type:"Red", region:"Saint-Émilion, Bordeaux", price:180, score:"96 pts", tag:"bordeaux", style:"bold", pairings:["Lamb","Duck","Aged Cheese"],
        why:"A newly-elevated Premier Grand Cru Classé A — same tier as Cheval Blanc. Complex, elegant, and built for the long haul.",
        details:"Deep garnet, with aromas of graphite, dark plum, and cedar. Silky tannins with a long finish. Drinking window: 2026–2042." },
      { name:"Château Léoville-Barton", producer:"Château Léoville-Barton", type:"Red", region:"Saint-Julien, Bordeaux", price:85, score:"94 pts", tag:"bordeaux", style:"bold", pairings:["Ribeye","Venison","Mushroom Risotto"],
        why:"One of the most consistent overperformers in Bordeaux — Second Growth quality at a fraction of the price.",
        details:"Classic Saint-Julien structure with cassis, tobacco, and cedar. Austere in youth but rewarding with age. Drinking window: 2025–2038." },
      { name:"Château Pichon Baron", producer:"Château Pichon Baron", type:"Red", region:"Pauillac, Bordeaux", price:110, score:"95 pts", tag:"bordeaux", style:"bold", pairings:["Beef","Game","Truffle"],
        why:"Powerful, structured Pauillac with classic Cabernet character — a worthy neighbour to Latour and Mouton.",
        details:"Dense, concentrated palate with blackcurrant, lead pencil, and espresso. Full body with firm tannins. Drinking window: 2026–2042." },
      { name:"Opus One", producer:"Opus One Winery", type:"Red", region:"Napa Valley, CA", price:420, score:"97 pts", tag:"napa", style:"bold", pairings:["Prime Rib","Filet Mignon","Dark Chocolate"],
        why:"The California answer to Bordeaux. A collaboration between Mondavi and Mouton Rothschild — this is as prestigious as Napa gets.",
        details:"Lush cassis, black cherry, and violet with notes of graphite and mocha. Velvet tannins, extraordinary length. Drinking window: 2024–2045." },
      { name:"Dominus Estate", producer:"Dominus Estate", type:"Red", region:"Napa Valley, CA", price:185, score:"96 pts", tag:"napa", style:"bold", pairings:["Lamb","Braised Beef","Hard Cheese"],
        why:"Made by Christian Moueix of Pétrus fame — brings Old World restraint to Napa. Cellar-worthy and distinctive.",
        details:"Earthy and complex — dark fruit with notes of iron, sage, and dried herb. More Bordeaux-like than typical Napa. Drinking window: 2026–2040." },
      { name:"Shafer Hillside Select", producer:"Shafer Vineyards", type:"Red", region:"Stags Leap, Napa", price:295, score:"98 pts", tag:"napa", style:"bold", pairings:["Porterhouse","Lamb Chops","Smoked Meat"],
        why:"A legendary single-vineyard Cab from one of Napa's most storied estates. Trophy wine status, fully deserved.",
        details:"Explosive blackberry, cassis, and dark chocolate with silky, seamless tannins. One of the most complete Napa Cabs made. Drinking window: 2026–2048." },
      { name:"Joseph Drouhin Chambolle-Musigny", producer:"Maison Joseph Drouhin", type:"Red", region:"Côte de Nuits, Burgundy", price:95, score:"93 pts", tag:"pinot", style:"elegant", pairings:["Duck","Salmon","Mushroom"],
        why:"The most feminine and floral of all Burgundy communes. Pure silk in a glass.",
        details:"Pale ruby with enchanting aromas of red cherry, violet, and rose petal. Delicate yet persistent. Drinking window: 2024–2034." },
      { name:"Domaine Faiveley Gevrey-Chambertin", producer:"Domaine Faiveley", type:"Red", region:"Gevrey-Chambertin, Burgundy", price:120, score:"94 pts", tag:"pinot", style:"bold", pairings:["Game","Duck Confit","Truffle"],
        why:"The archetypal Gevrey — earthy, structured, masculine Pinot with tremendous depth. A world classic.",
        details:"Dark cherry, forest floor, and subtle spice. Fuller-bodied than most Burgundy. Drinking window: 2025–2036." },
      { name:"Littorai Pivot Vineyard Pinot Noir", producer:"Littorai", type:"Red", region:"Sonoma Coast, CA", price:75, score:"95 pts", tag:"pinot", style:"elegant", pairings:["Salmon","Pork","Mushroom"],
        why:"If you love La Crema, this is the next level up — same coast, far more complexity and depth.",
        details:"Wild strawberry, pomegranate, and forest floor with a long mineral finish. Biodynamic farming. Drinking window: 2024–2032." },
      { name:"Billecart-Salmon Blanc de Blancs", producer:"Billecart-Salmon", type:"Sparkling", region:"Champagne, France", price:95, score:"95 pts", tag:"champagne", style:"elegant", pairings:["Oysters","Sashimi","Lobster"],
        why:"If you enjoy Ruinart Blanc de Blancs, this is the step up — more complexity, longer finish, still pure Chardonnay.",
        details:"Green apple, lemon zest, and brioche on the nose. Creamy mousse, vibrant acidity, and exceptional length. Drinking window: 2024–2035." },
      { name:"Pol Roger Cuvée Sir Winston Churchill", producer:"Pol Roger", type:"Sparkling", region:"Champagne, France", price:220, score:"98 pts", tag:"champagne", style:"bold", pairings:["Caviar","Foie Gras","Celebration"],
        why:"Churchill's personal favourite — one of the most iconic prestige cuvées ever made. Rich, complex, extraordinary.",
        details:"Golden with tiny persistent bubbles. Toasted brioche, honey, and citrus peel. Profound depth and 20+ year ageing potential." },
      { name:"Pierre Gimonnet & Fils Blanc de Blancs", producer:"Pierre Gimonnet", type:"Sparkling", region:"Côte des Blancs, Champagne", price:55, score:"93 pts", tag:"champagne", style:"light", pairings:["Aperitif","Light Seafood","Cheese"],
        why:"Exceptional grower Champagne at an accessible price. Pure finesse — the kind of discovery that makes wine lovers evangelical.",
        details:"Chalky minerality with lemon cream and white flowers. Elegant, precise, and energetic. Drinking window: 2024–2030." },
      { name:"Château Minuty M de Minuty Rosé", producer:"Château Minuty", type:"Rosé", region:"Provence, France", price:22, score:"91 pts", tag:"rosé", style:"light", pairings:["Salads","Grilled Fish","Charcuterie"],
        why:"A step above everyday Provence rosé — the pale colour, delicate fruit, and dry finish make it endlessly versatile.",
        details:"Pale salmon with aromas of white peach, citrus, and herbs. Crisp, dry, and refreshing. Drink within 2 years." },
      { name:"Domaine Ott Clos Mireille Rosé", producer:"Domaine Ott", type:"Rosé", region:"Côtes de Provence, France", price:48, score:"93 pts", tag:"rosé", style:"elegant", pairings:["Lobster","Grilled Prawns","Mediterranean"],
        why:"The gold standard of premium Provence rosé. More texture and complexity than anything at this price.",
        details:"Deeper salmon hue with stone fruit, floral notes, and a rich, rounded palate. Unusual depth for a rosé. Drink within 3 years." },
      { name:"Dog Point Sauvignon Blanc", producer:"Dog Point Vineyard", type:"White", region:"Marlborough, NZ", price:24, score:"93 pts", tag:"nz", style:"light", pairings:["Goat Cheese","Asparagus","Shellfish"],
        why:"Made by the original Cloudy Bay winemakers — more complexity and persistence at a similar price point.",
        details:"Passionfruit, citrus, and freshly cut grass with vibrant acidity. Fuller and more textured than Cloudy Bay. Drink within 3 years." },
      { name:"Craggy Range Te Muna Sauvignon Blanc", producer:"Craggy Range", type:"White", region:"Martinborough, NZ", price:28, score:"94 pts", tag:"nz", style:"elegant", pairings:["Oysters","White Fish","Salads"],
        why:"Martinborough adds minerality and body that Marlborough can't match. A brilliant evolution for your palate.",
        details:"Flint, lime, and green herbs on a taut, mineral palate. More Sancerre-like than typical NZ Sauvignon. Drink within 4 years." },
      { name:"Domaine Leflaive Mâcon-Verzé", producer:"Domaine Leflaive", type:"White", region:"Burgundy, France", price:45, score:"93 pts", tag:"white", style:"elegant", pairings:["Chicken","Scallops","Soft Cheese"],
        why:"If you love Sauvignon Blanc, this Chardonnay from a legendary Burgundy domaine will open a new world for you.",
        details:"Honeysuckle, white peach, and subtle oak. Biodynamic viticulture from one of Burgundy's greatest names. Drinking window: 2024–2030." },
      { name:"Tignanello", producer:"Antinori", type:"Red", region:"Tuscany, Italy", price:95, score:"95 pts", tag:"italy", style:"bold", pairings:["Pasta","Bistecca","Aged Pecorino"],
        why:"The original Super Tuscan — Sangiovese with Cabernet, no rules, pure ambition. A genuine icon.",
        details:"Dark cherry, tobacco, leather, and spice. Medium-full body with firm, drying tannins. Drinking window: 2025–2040." },
      { name:"Vega Sicilia Único", producer:"Vega Sicilia", type:"Red", region:"Ribera del Duero, Spain", price:350, score:"98 pts", tag:"spain", style:"bold", pairings:["Roast Lamb","Game","Ibérico Ham"],
        why:"Spain's greatest wine. Aged over a decade before release — extraordinary complexity that rewards patient collectors.",
        details:"Aged 10+ years before release. Dried fruit, cedar, tobacco, and subtle vanilla. Immortal structure. Drinking window: 2026–2060." },
      { name:"Caymus Special Selection Cabernet", producer:"Caymus Vineyards", type:"Red", region:"Napa Valley, CA", price:165, score:"96 pts", tag:"napa", style:"bold", pairings:["Steak","BBQ","Dark Chocolate"],
        why:"Plush, opulent, and crowd-pleasing Napa Cab. Consistently one of California's highest-rated and most celebrated bottles.",
        details:"Ripe blackberry, vanilla, and mocha with a lush, full-bodied palate. Very approachable now, better with 2-5 years. Drinking window: 2025–2035." },
    ];

    // Score and personalise picks based on collection + filters
    const scored = allPicks.map(p => {
      let score = 0;
      let personalReason = "";

      if (hasBordeaux && p.tag === "bordeaux") { score += 3; personalReason = `You already love Bordeaux (${wines.find(w => (w.region||"").toLowerCase().includes("bordeaux"))?.name}) — this is a natural next step in that tradition.`; }
      if (hasNapa && p.tag === "napa") { score += 3; personalReason = `You have ${wines.find(w => (w.region||"").toLowerCase().includes("napa"))?.name} in your cellar — this pairs perfectly with that style.`; }
      if (hasBurgundy && p.tag === "pinot") { score += 3; personalReason = `Given your love of Pinot Noir, this is a must-explore.`; }
      if (hasChampagne && p.tag === "champagne") { score += 3; personalReason = `You already appreciate fine Champagne — this is the next level from what you have.`; }
      if (hasProvence && p.tag === "rosé") { score += 3; personalReason = `You enjoy Provence rosé — this is a refined upgrade on your ${wines.find(w => (w.region||"").toLowerCase().includes("provence"))?.name}.`; }
      if (hasNZ && p.tag === "nz") { score += 3; personalReason = `You clearly enjoy NZ Sauvignon Blanc — this is the most exciting bottle in that style right now.`; }
      if (!personalReason && likesRed && p.type === "Red") { personalReason = "Based on your strong preference for red wines, this is a great addition to your collection."; }
      if (!personalReason) personalReason = "This wine would add a new dimension to your collection and broaden your palate.";

      const already = regions.filter(r => r.includes(p.region.toLowerCase().split(",")[0])).length;
      if (already > 0) score -= 1;
      if (Math.abs(p.price - avgPrice) < 30) score += 1;
      if (likesRed && p.type === "Red") score += 1;

      // Apply filters
      if (filters.type !== "Any" && p.type !== filters.type) score -= 99;
      if (filters.budget === "Under $50" && p.price >= 50) score -= 99;
      if (filters.budget === "$50–$150" && (p.price < 50 || p.price > 150)) score -= 99;
      if (filters.budget === "$150+" && p.price < 150) score -= 99;
      if (filters.style !== "Any" && p.style !== filters.style) score -= 99;

      return { ...p, _score: score, personalReason };
    }).filter(p => p._score > -50);

    scored.sort((a, b) => b._score - a._score);
    const seen = new Set();
    const picks = [];
    for (const p of scored) {
      if (picks.length >= 6) break;
      if (!seen.has(p.tag) || picks.length >= 4) { picks.push(p); seen.add(p.tag); }
    }
    for (const p of scored) {
      if (picks.length >= 6) break;
      if (!picks.includes(p)) picks.push(p);
    }

    setTimeout(() => {
      setDiscovers(picks.slice(0, 6));
      setDiscLoading(false);
    }, 700);
  };

  const analyzePortfolio = async () => {
    setPortLoading(true); setPortfolio(null); setPortInsight(null);
    const col = wines.map(w => `${w.name}, ${w.vintage}, ${w.type}, ${w.region}, qty:${w.qty}, paid $${w.purchasePrice||0}/btl`).join("\n");
    try {
      const txt = await callClaude(`Wine investment analyst. Estimate 2026 market values:\n\n${col}\n\nReturn ONLY JSON: {"wines":[{"name_match":"exact wine name","currentPrice":80,"changePercent":35}],"totalPurchased":5000,"totalCurrent":6800,"totalGain":1800,"gainPercent":36,"insight":"3-4 sentence paragraph"}`);
      const data = JSON.parse(txt);
      const matched = wines.map(w => {
        const m = data.wines?.find(d => d.name_match?.toLowerCase().includes(w.name.toLowerCase().slice(0,7))) || { currentPrice:w.purchasePrice, changePercent:0 };
        return { ...w, currentPrice:m.currentPrice||w.purchasePrice, changePercent:m.changePercent||0 };
      });
      setPortfolio({ wines:matched, totalPurchased:data.totalPurchased, totalCurrent:data.totalCurrent, totalGain:data.totalGain, gainPercent:data.gainPercent });
      setPortInsight(data.insight);
    } catch(e) {}
    setPortLoading(false);
  };

  return (
    <div className="app">
      <style>{STYLES}</style>

      <header className="header">
        <div className="logo">
          <div className="logo-icon">🍷</div>
          <div>
            <h1>Vino</h1>
            <p>YOUR CELLAR · YOUR TASTE</p>
          </div>
        </div>
        <nav className="nav">
          {[["collection","My Cellar"],["tonight","Tonight?"],["discover","Discover"],["portfolio","Portfolio"]].map(([k,l]) => (
            <button key={k} className={`nav-btn ${view===k?"active":""}`} onClick={() => setView(k)}>{l}</button>
          ))}
        </nav>
      </header>

      <main className="main">

        {/* ── COLLECTION ── */}
        {view === "collection" && <>
          <div className="stats-row">
            {[["Bottles",stats.total],["Wines",stats.unique],["Ready",stats.ready],["Est. Value",fmt(stats.value)]].map(([l,v]) => (
              <div key={l} className="stat-card"><div className="stat-value">{v}</div><div className="stat-label">{l}</div></div>
            ))}
          </div>
          <div className="collection-header">
            <div className="collection-title"><h2>Your Cellar</h2><p>{filtered.length} wine{filtered.length!==1?"s":""}{drunkLog.length>0?` · ${drunkLog.length} drunk`:""}</p></div>
            <button className="add-btn" onClick={() => setShowAdd(true)}>＋ Add Wine</button>
          </div>

          <div className="tab-row">
            <button className={`tab-btn ${collTab==="cellar"?"active":""}`} onClick={() => setCollTab("cellar")}>🍾 In Cellar ({wines.length})</button>
            <button className={`tab-btn ${collTab==="history"?"active":""}`} onClick={() => setCollTab("history")}>🍷 Drunk ({drunkLog.length})</button>
          </div>

          {collTab === "cellar" && <>
            <div className="filters">
              {["All","Red","White","Rosé","Sparkling"].map(f => <button key={f} className={`filter-chip ${filter===f?"active":""}`} onClick={() => setFilter(f)}>{f}</button>)}
            </div>
            {filtered.length === 0
              ? <div className="empty-state"><div className="icon">🍾</div><h3>Your cellar awaits</h3><p>Add your first wine to get started</p></div>
              : <div className="wine-grid">
                  {filtered.map(w => {
                    const status = getReadyStatus(w);
                    return (
                      <div key={w.id} className="wine-card">
                        <div onClick={() => setSelected(w)}>
                          <div className="wine-card-top">
                            <span className={`wine-type-badge ${getBadge(w.type)}`}>{w.type}</span>
                            <span className="wine-qty">×{w.qty}</span>
                          </div>
                          <div className="wine-name">{w.name}</div>
                          <div className="wine-producer">{w.producer}</div>
                          <div className="wine-meta">
                            <div><div className="wine-meta-label">Vintage</div><div className="wine-meta-value">{w.vintage}</div></div>
                            <div><div className="wine-meta-label">Region</div><div className="wine-meta-value" style={{fontSize:11}}>{w.region}</div></div>
                          </div>
                          {w.notes.length > 0 && <div className="has-notes">✦ {w.notes.length} tasting note{w.notes.length!==1?"s":""}</div>}
                          <div className="wine-card-footer">
                            <div className="drink-window">Drink <span>{w.drinkFrom}–{w.drinkUntil}</span></div>
                            <span className={`ready-badge ${status==="Ready"?"ready-yes":status==="Almost"?"ready-soon":"ready-wait"}`}>
                              {status==="Ready"?"✓ Ready":status==="Almost"?"Almost":"Hold"}
                            </span>
                          </div>
                        </div>
                        <button className="drink-one-btn" onClick={e => { e.stopPropagation(); setConfirmDrink(w); }}>
                          🍷 Mark a Bottle as Drunk
                        </button>
                      </div>
                    );
                  })}
                </div>
            }
          </>}

          {collTab === "history" && <>
            {drunkLog.length === 0
              ? <div className="empty-state"><div className="icon">🥂</div><h3>No bottles drunk yet</h3><p>Mark bottles as drunk from your cellar and they'll appear here.</p></div>
              : <div className="drunk-grid">
                  {drunkLog.map(w => (
                    <div key={w.drunkId} className="drunk-card">
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                        <span className={`wine-type-badge ${getBadge(w.type)}`}>{w.type}</span>
                        <span className="drunk-badge">✓ Enjoyed</span>
                      </div>
                      <div className="wine-name">{w.name}</div>
                      <div className="wine-producer">{w.producer}</div>
                      <div className="wine-meta" style={{marginTop:8}}>
                        <div><div className="wine-meta-label">Vintage</div><div className="wine-meta-value">{w.vintage}</div></div>
                        <div><div className="wine-meta-label">Region</div><div className="wine-meta-value" style={{fontSize:11}}>{w.region}</div></div>
                      </div>
                      {w.notes.length > 0 && <div className="has-notes" style={{marginTop:8}}>✦ {w.notes.length} tasting note{w.notes.length!==1?"s":""}</div>}
                      <div className="drunk-date">Opened on {w.drunkOn}</div>
                    </div>
                  ))}
                </div>
            }
          </>}
        </>}

        {/* ── TONIGHT ── */}
        {view === "tonight" && <>
          <div className="tonight-hero">
            <h2>What should I open tonight?</h2>
            <p>Tell me about your evening — I'll pick the perfect bottle.</p>
          </div>
          <div className="prompt-area" style={{maxWidth:600,margin:"0 auto 24px"}}>
            <div className="prompt-label">Tonight's occasion</div>
            <textarea className="prompt-input" rows={2} placeholder="e.g. Grilling lamb chops, warm evening on the patio..." value={prompt} onChange={e => setPrompt(e.target.value)} />
            <div className="prompt-tags">{SUGGESTIONS.map(s => <button key={s} className="prompt-tag" onClick={() => setPrompt(s)}>{s}</button>)}</div>
            <button className="ask-btn" onClick={getRecommendation} disabled={loading||!prompt.trim()||!wines.length}>
              {loading ? "Consulting your sommelier..." : "Find My Wine →"}
            </button>
          </div>
          {loading && <div className="loading-state"><div className="loading-dots"><span/><span/><span/></div><p className="loading-text">Browsing your cellar...</p></div>}
          {rec && !loading && (
            <div className="recommendation">
              <div className="rec-header">✦ Tonight's Recommendation</div>
              <div className="rec-card">
                <div className="rec-wine-name">{rec.primary.name}</div>
                <div className="rec-wine-sub">From your collection</div>
                <div className="rec-reason">{rec.primary.reason}</div>
              </div>
              {rec.alternatives?.length > 0 && (
                <div className="rec-alts">
                  <h4>Also worth considering</h4>
                  {rec.alternatives.map((a,i) => <div key={i} className="alt-item"><div className="alt-dot"/>{a}</div>)}
                </div>
              )}
            </div>
          )}
        </>}

        {/* ── DISCOVER ── */}
        {view === "discover" && <>
          <div className="section-header">
            <div className="section-title">
              <h2>Discover New Wines</h2>
              <p>Personalised picks based on your taste profile</p>
            </div>
            <button className="action-btn" onClick={() => getDiscovers()} disabled={discLoading}>
              {discLoading ? "Finding wines..." : discovers.length > 0 ? "↻ Refresh" : "✦ Get Picks"}
            </button>
          </div>

          {/* FILTER PANEL */}
          <div className="disc-filter-panel">
            <h4>Customise your picks</h4>
            <div className="disc-filter-row">
              <div className="disc-filter-group">
                <div className="disc-filter-label">Wine Type</div>
                <div className="disc-filter-chips">
                  {["Any","Red","White","Sparkling","Rosé"].map(v => (
                    <button key={v} className={`disc-chip ${discFilters.type===v?"active":""}`} onClick={() => {
                      const f = {...discFilters, type:v};
                      setDiscFilters(f);
                      if (discovers.length > 0) getDiscovers(f);
                    }}>{v}</button>
                  ))}
                </div>
              </div>
              <div className="disc-filter-group">
                <div className="disc-filter-label">Budget</div>
                <div className="disc-filter-chips">
                  {["Any","Under $50","$50–$150","$150+"].map(v => (
                    <button key={v} className={`disc-chip ${discFilters.budget===v?"active":""}`} onClick={() => {
                      const f = {...discFilters, budget:v};
                      setDiscFilters(f);
                      if (discovers.length > 0) getDiscovers(f);
                    }}>{v}</button>
                  ))}
                </div>
              </div>
              <div className="disc-filter-group">
                <div className="disc-filter-label">Style</div>
                <div className="disc-filter-chips">
                  {["Any","Bold","Elegant","Light"].map(v => (
                    <button key={v} className={`disc-chip ${discFilters.style===v?"active":""}`} onClick={() => {
                      const f = {...discFilters, style: v==="Any"?"Any":v.toLowerCase()};
                      setDiscFilters(f);
                      if (discovers.length > 0) getDiscovers(f);
                    }}>{v}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {discLoading && <div className="loading-state"><div className="loading-dots"><span/><span/><span/></div><p className="loading-text">Analysing your palate...</p></div>}
          {!discLoading && discovers.length===0 && (
            <div className="empty-state"><div className="icon">🔭</div><h3>Expand your cellar</h3><p>Set your preferences above then click "Get Picks".</p></div>
          )}
          {discovers.length > 0 && (
            <div className="discover-grid">
              {discovers.map((d,i) => (
                <div key={i} className="discover-card">
                  <div className="discover-card-body">
                    <div className="discover-card-top">
                      <div>
                        <span className={`wine-type-badge ${getBadge(d.type)}`} style={{fontSize:8,padding:"2px 7px"}}>{d.type}</span>
                      </div>
                      <div style={{display:"flex",gap:6,alignItems:"center"}}>
                        <div className="discover-score">{d.score}</div>
                        <div className="discover-price">${d.price}</div>
                      </div>
                    </div>
                    <div className="discover-name">{d.name}</div>
                    <div className="discover-producer">{d.producer} · {d.region}</div>
                    <div className="discover-why">{d.why}</div>
                    <div className="discover-personal">
                      <span className="discover-personal-icon">✦</span>
                      <span className="discover-personal-text">{d.personalReason}</span>
                    </div>
                    {d.pairings?.length > 0 && (
                      <div className="discover-pairings">
                        {d.pairings.map((p,j) => <span key={j} className="discover-pairing-tag">🍽 {p}</span>)}
                      </div>
                    )}
                  </div>
                  <button className="discover-expand-btn" onClick={() => setExpandedDiscover(expandedDiscover===i ? null : i)}>
                    {expandedDiscover===i ? "▲ Hide details" : "▼ Tasting notes & details"}
                  </button>
                  {expandedDiscover===i && (
                    <div className="discover-detail">
                      <div className="discover-detail-grid">
                        <div className="discover-detail-item"><div className="discover-detail-label">Style</div><div className="discover-detail-val" style={{textTransform:"capitalize"}}>{d.style}</div></div>
                        <div className="discover-detail-item"><div className="discover-detail-label">Price</div><div className="discover-detail-val">${d.price} / bottle</div></div>
                        <div className="discover-detail-item"><div className="discover-detail-label">Region</div><div className="discover-detail-val">{d.region}</div></div>
                        <div className="discover-detail-item"><div className="discover-detail-label">Score</div><div className="discover-detail-val">{d.score}</div></div>
                      </div>
                      <div className="discover-detail-label" style={{marginBottom:5}}>Tasting Notes</div>
                      <div style={{fontSize:13,color:"var(--ink)",lineHeight:1.65}}>{d.details}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>}

        {/* ── PORTFOLIO / PRICE COMPARISON ── */}
        {view === "portfolio" && (() => {
          const winesWithPrice = wines.filter(w => w.purchasePrice > 0);
          const hasPriceData = Object.keys(priceData).length > 0;

          // Enrich wines with price data
          const enriched = winesWithPrice.map(w => {
            const pd = priceData[w.id];
            const currentPrice = pd?.currentPrice || w.purchasePrice;
            const gainPct = Math.round(((currentPrice - w.purchasePrice) / w.purchasePrice) * 100);
            const totalPaid = w.purchasePrice * w.qty;
            const totalNow = currentPrice * w.qty;
            return { ...w, currentPrice, gainPct, totalPaid, totalNow, trend: pd?.trend || "flat", note: pd?.note || "", confidence: pd?.confidence || "medium" };
          });

          // Filter + sort
          const searched = enriched.filter(w => w.name.toLowerCase().includes(priceSearch.toLowerCase()) || w.region?.toLowerCase().includes(priceSearch.toLowerCase()));
          const sorted = [...searched].sort((a, b) => {
            if (priceSort === "gain-desc") return b.gainPct - a.gainPct;
            if (priceSort === "gain-asc") return a.gainPct - b.gainPct;
            if (priceSort === "value-desc") return b.totalNow - a.totalNow;
            if (priceSort === "name") return a.name.localeCompare(b.name);
            return 0;
          });

          const totalPaid = enriched.reduce((a, w) => a + w.totalPaid, 0);
          const totalNow = enriched.reduce((a, w) => a + w.totalNow, 0);
          const totalGain = totalNow - totalPaid;
          const totalGainPct = totalPaid > 0 ? Math.round((totalGain / totalPaid) * 100) : 0;
          const maxPrice = Math.max(...enriched.map(w => Math.max(w.purchasePrice, w.currentPrice)), 1);

          return <>
            <div className="section-header">
              <div className="section-title">
                <h2>Price Comparison</h2>
                <p>What you paid vs. what it's worth now</p>
              </div>
              <button className="action-btn" onClick={fetchPrices} disabled={priceLoading}>
                {priceLoading ? "Fetching prices..." : hasPriceData ? "↻ Refresh Prices" : "✦ Get Market Prices"}
              </button>
            </div>

            {winesWithPrice.length < wines.length && (
              <div className="no-prices-hint">
                💡 <span>{wines.length - winesWithPrice.length} wine{wines.length - winesWithPrice.length !== 1 ? "s are" : " is"} missing a purchase price. Edit them to include them in this comparison.</span>
              </div>
            )}

            {hasPriceData && (
              <div className="price-total-banner">
                <div className="ptb-item"><div className="ptb-label">Total Paid</div><div className="ptb-val">{fmt(totalPaid)}</div></div>
                <div className="ptb-divider"/>
                <div className="ptb-item"><div className="ptb-label">Est. Value Now</div><div className="ptb-val">{fmt(totalNow)}</div></div>
                <div className="ptb-divider"/>
                <div className="ptb-item">
                  <div className="ptb-label">Total Gain / Loss</div>
                  <div className={totalGain >= 0 ? "ptb-gain" : "ptb-val"} style={totalGain < 0 ? {color:"#e07070"} : {}}>
                    {totalGain >= 0 ? "+" : ""}{fmt(totalGain)} ({totalGain >= 0 ? "+" : ""}{totalGainPct}%)
                  </div>
                </div>
              </div>
            )}

            <div className="price-tool">
              <div className="price-tool-header">
                <h3>{hasPriceData ? `${sorted.length} Wine${sorted.length !== 1 ? "s" : ""}` : "Your Collection"}</h3>
                <input className="price-search" placeholder="Search wines..." value={priceSearch} onChange={e => setPriceSearch(e.target.value)} />
              </div>

              {hasPriceData && (
                <div className="price-sort-row">
                  {[["gain-desc","Biggest Gain ↓"],["gain-asc","Biggest Loss ↓"],["value-desc","Most Valuable"],["name","A–Z"]].map(([k,l]) => (
                    <button key={k} className={`sort-chip ${priceSort===k?"active":""}`} onClick={() => setPriceSort(k)}>{l}</button>
                  ))}
                </div>
              )}

              {priceLoading && <div className="loading-state"><div className="loading-dots"><span/><span/><span/></div><p className="loading-text">Checking market prices...</p></div>}
              {priceError && !priceLoading && (
                <div style={{background:"#fff0f0",border:"1px solid rgba(123,31,46,0.2)",borderRadius:10,padding:"14px 18px",marginBottom:16,color:"var(--wine)",fontSize:13,fontFamily:"'DM Mono',monospace",lineHeight:1.6}}>
                  ⚠ {priceError}
                </div>
              )}

              {!priceLoading && (hasPriceData ? sorted : enriched).map(w => {
                const gain = hasPriceData ? w.gainPct : null;
                const pillCls = gain === null ? "pill-flat" : gain > 0 ? "pill-up" : gain < 0 ? "pill-down" : "pill-flat";
                const gainPct = gain !== null ? (gain > 0 ? "+" : "") + gain + "%" : null;
                const gainAmt = gain !== null ? (w.currentPrice - w.purchasePrice) * w.qty : null;
                const nowColCls = gain === null ? "" : gain > 0 ? "price-col-now-up" : gain < 0 ? "price-col-now-down" : "";
                const changeCls = gain === null ? "change-flat" : gain > 0 ? "change-up" : gain < 0 ? "change-down" : "change-flat";

                return (
                  <div key={w.id} className="price-card">
                    <div className="price-card-top">
                      <div className="price-card-name">
                        <h4>{w.name}</h4>
                        <p>{w.vintage} · {w.type} · {w.region} · ×{w.qty} bottle{w.qty !== 1 ? "s" : ""}</p>
                      </div>
                      {gain !== null && (
                        <span className={`price-pill ${pillCls}`}>
                          {gain > 0 ? "▲" : gain < 0 ? "▼" : "–"} {Math.abs(gain)}%
                        </span>
                      )}
                    </div>

                    {hasPriceData ? (
                      <div className="price-cols">
                        {/* PAID column */}
                        <div className="price-col price-col-paid">
                          <div className="price-col-label">💳 Price Paid</div>
                          <div className="price-col-amount" style={{color:"var(--ink)"}}>${w.purchasePrice}</div>
                          <div className="price-col-total">×{w.qty} = {fmt(w.purchasePrice * w.qty)} total</div>
                        </div>
                        <div className="price-col-divider"/>
                        {/* NOW column */}
                        <div className={`price-col price-col-now ${nowColCls}`}>
                          <div className="price-col-label">
                            📈 Est. Market Value
                          </div>
                          <div className="price-col-amount" style={{color: gain > 0 ? "var(--green)" : gain < 0 ? "var(--wine)" : "var(--ink)"}}>${w.currentPrice}</div>
                          <div className="price-col-total">×{w.qty} = {fmt(w.currentPrice * w.qty)} total</div>
                          <span className={`price-col-change ${changeCls}`}>
                            {gain > 0 ? "▲" : gain < 0 ? "▼" : "–"} {gainPct} &nbsp;·&nbsp; {gainAmt >= 0 ? "+" : ""}{fmt(gainAmt)}
                          </span>
                          {w.note && <div className="price-col-note">{w.note}</div>}
                        </div>
                      </div>
                    ) : (
                      <div style={{padding:"14px 16px",background:"rgba(138,112,96,0.05)",borderRadius:10,border:"1px solid var(--border)",textAlign:"center"}}>
                        <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:"var(--ink)",marginBottom:4}}>${w.purchasePrice} <span style={{fontSize:14,color:"var(--muted)",fontFamily:"'Cormorant Garamond',serif"}}>/bottle</span></div>
                        <div style={{fontSize:12,color:"var(--muted)"}}>×{w.qty} = {fmt(w.purchasePrice * w.qty)} total paid</div>
                        <div style={{marginTop:10,fontSize:12,color:"var(--muted)",fontStyle:"italic"}}>Click "Get Market Prices" to compare ↑</div>
                      </div>
                    )}
                  </div>
                );
              })}
              {hasPriceData && <p style={{marginTop:14,fontSize:11,color:"var(--muted)",textAlign:"center",fontFamily:"'DM Mono',monospace"}}>* AI estimates for guidance only. Actual values vary by market & condition.</p>}
            </div>
          </>;
        })()}
      </main>

      {/* ── ADD WINE MODAL ── */}
      {showAdd && (
        <div className="modal-overlay" onClick={e => e.target===e.currentTarget && setShowAdd(false)}>
          <div className="modal">
            <h3>Add to Your Cellar</h3>
            <div className="form-group">
              <label className="form-label">Wine Name *</label>
              <div style={{display:"flex",gap:7}}>
                <input className="form-input" style={{flex:1}} placeholder="e.g. Château Pichon Baron" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} />
                <button className="btn-gold" onClick={autoFill} disabled={autoLoading||!form.name.trim()}>{autoLoading?"...":"✦ Auto-fill"}</button>
              </div>
            </div>
            <div className="auto-hint">💡 Type a wine name then click <strong>Auto-fill</strong> to populate all details automatically.</div>
            {autoLoading && <div style={{textAlign:"center",padding:"6px 0",color:"var(--muted)",fontSize:13,fontStyle:"italic"}}>Looking up wine...</div>}
            <div className="form-group"><label className="form-label">Producer</label><input className="form-input" placeholder="Producer name" value={form.producer} onChange={e => setForm(f=>({...f,producer:e.target.value}))} /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))}>
                  <option>Red</option><option>White</option><option>Rosé</option><option>Sparkling</option>
                </select>
              </div>
              <div className="form-group"><label className="form-label">Vintage</label><input className="form-input" type="number" placeholder="2020" value={form.vintage} onChange={e => setForm(f=>({...f,vintage:e.target.value}))} /></div>
            </div>
            <div className="form-group"><label className="form-label">Region</label><input className="form-input" placeholder="e.g. Bordeaux, France" value={form.region} onChange={e => setForm(f=>({...f,region:e.target.value}))} /></div>
            <div className="form-group"><label className="form-label">Varietal</label><input className="form-input" placeholder="e.g. Cabernet Sauvignon" value={form.varietal} onChange={e => setForm(f=>({...f,varietal:e.target.value}))} /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Quantity</label><input className="form-input" type="number" min="1" value={form.qty} onChange={e => setForm(f=>({...f,qty:e.target.value}))} /></div>
              <div className="form-group"><label className="form-label">Purchase Price ($)</label><input className="form-input" type="number" placeholder="45" value={form.purchasePrice} onChange={e => setForm(f=>({...f,purchasePrice:e.target.value}))} /></div>
            </div>
            <div className="form-group"><label className="form-label">Storage Location</label><input className="form-input" placeholder="e.g. Rack A, Fridge" value={form.location} onChange={e => setForm(f=>({...f,location:e.target.value}))} /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Drink From</label><input className="form-input" type="number" placeholder="2024" value={form.drinkFrom} onChange={e => setForm(f=>({...f,drinkFrom:e.target.value}))} /></div>
              <div className="form-group"><label className="form-label">Drink Until</label><input className="form-input" type="number" placeholder="2035" value={form.drinkUntil} onChange={e => setForm(f=>({...f,drinkUntil:e.target.value}))} /></div>
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn-primary" onClick={addWine} disabled={!form.name}>Add to Cellar</button>
            </div>
          </div>
        </div>
      )}

      {/* ── CONFIRM DRINK MODAL ── */}
      {confirmDrink && (
        <div className="confirm-overlay" onClick={e => e.target===e.currentTarget && setConfirmDrink(null)}>
          <div className="confirm-box">
            <div className="icon">🍷</div>
            <h4>Cheers!</h4>
            <p>Mark one bottle of <strong>{confirmDrink.name}</strong> as drunk?{confirmDrink.qty === 1 ? " This is your last bottle — it will be moved to your history." : ` You'll have ${confirmDrink.qty - 1} bottle${confirmDrink.qty - 1 !== 1 ? "s" : ""} remaining.`}</p>
            <div className="confirm-actions">
              <button className="btn-secondary" onClick={() => setConfirmDrink(null)}>Cancel</button>
              <button className="btn-drink" onClick={() => drinkOne(confirmDrink)}>Yes, I drank it 🥂</button>
            </div>
          </div>
        </div>
      )}

      {/* ── WINE DETAIL DRAWER WITH TASTING NOTES ── */}
      {selected && (
        <div className="drawer-overlay" onClick={e => e.target===e.currentTarget && setSelected(null)}>
          <div className="drawer">
            <button className="drawer-close" onClick={() => setSelected(null)}>✕</button>
            <div style={{clear:"both",paddingTop:8}}>
              <div className="drawer-type">{selected.type} · {selected.vintage}</div>
              <div className="drawer-name">{selected.name}</div>
              <div className="drawer-producer">{selected.producer}</div>
              <div className="drawer-meta-grid">
                {[["Region",selected.region],["Varietal",selected.varietal],["Bottles",`×${selected.qty}`],["Location",selected.location||"—"],["Drink Window",`${selected.drinkFrom}–${selected.drinkUntil}`],["Paid",`$${selected.purchasePrice}/btl`]].map(([l,v]) => (
                  <div key={l} className="drawer-meta-item">
                    <span className="wine-meta-label">{l}</span>
                    <span style={{fontSize:13,marginTop:3}}>{v}</span>
                  </div>
                ))}
              </div>

              <div className="notes-section">
                <h4>Tasting Notes</h4>
                <div className="add-note-form">
                  <h5>Add a Note</h5>
                  <div className="rating-input">
                    {[1,2,3,4,5].map(s => (
                      <button key={s} className="star-btn" onClick={() => setNewNote(n=>({...n,rating:s}))}>{s<=newNote.rating?"★":"☆"}</button>
                    ))}
                    {newNote.rating > 0 && <span style={{fontSize:12,color:"var(--muted)",marginLeft:4,alignSelf:"center"}}>{newNote.rating}/5</span>}
                  </div>
                  <div className="form-group" style={{marginBottom:8}}>
                    <textarea className="form-textarea" placeholder="Describe what you taste, smell, experience..." rows={3} value={newNote.text} onChange={e => setNewNote(n=>({...n,text:e.target.value}))} style={{fontSize:13}} />
                  </div>
                  <div className="form-group" style={{marginBottom:10}}>
                    <input className="form-input" placeholder="Tags: cherry, oak, tannic (comma separated)" value={newNote.tags} onChange={e => setNewNote(n=>({...n,tags:e.target.value}))} style={{fontSize:12}} />
                  </div>
                  <button className="btn-primary" style={{fontSize:13,padding:"8px"}} onClick={() => addNote(selected.id)} disabled={!newNote.text.trim()}>Save Note</button>
                </div>

                {selected.notes.length === 0
                  ? <p style={{color:"var(--muted)",fontSize:13,textAlign:"center",padding:"16px 0"}}>No tasting notes yet. Add one above!</p>
                  : selected.notes.map(note => (
                    <div key={note.id} className="note-item">
                      <div className="note-header">
                        <span className="note-date">{note.date}</span>
                        <span className="note-rating">{"★".repeat(note.rating)}{"☆".repeat(5-note.rating)}</span>
                      </div>
                      <div className="note-text">{note.text}</div>
                      {note.tags?.length > 0 && <div className="note-tags">{note.tags.map((t,i) => <span key={i} className="note-tag">{t}</span>)}</div>}
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
