import { CommandIdMapping, MessageTemplate, ServerEndpoint } from './types';

// Hardcoded AES key and IV from the game's client-side code
export const AES_KEY = 'pbc_efgfi1@l0nwp';
export const AES_IV = 'pbc_efgfi1@l0nwp';

// Command ID Mappings (from EEvent.js)
export const MAIN_IDS: CommandIdMapping[] = [
  { id: 1, name: 'MDM_GR_GAME', purpose: 'General Game/Room Commands (e.g., in-game actions, ping).' },
  { id: 100, name: 'MDM_MB_LOGON', purpose: 'Master/Broker Server Commands (Login, registration, user data, server lists, prizes).' },
  { id: 200, name: 'MDM_GR_MAINGAME', purpose: 'Core In-Game Logic (e.g., shooting, move, physics updates).' },
];

export const SUB_IDS: CommandIdMapping[] = [
  { id: 6, name: 'SUB_MB_LOGON_WEBSOCKET', context: '100', purpose: 'Client initial WebSocket login request.' },
  { id: 7, name: 'SUB_MB_LOGON_CHANGEPASSWORD', context: '100', purpose: 'Client request to change the account password.' },
  { id: 10, name: 'SUB_MB_LOGON_GETJPSCORE', context: '100', purpose: 'Client Request for the current Jackpot Score totals.' },
  { id: 11, name: 'SUB_MB_LOGON_GETGAMESERVER', context: '100', purpose: 'Client request for the list of available game servers.' },
  { id: 16, name: 'SUB_MB_LOGON_CHOUJIANG', context: '100', purpose: 'Client request for the Daily Lottery/Prize spin.' },
  { id: 17, name: 'SUB_MB_MOD_NICKNAME', context: '100', purpose: 'Client request to modify nickname.' },
  { id: 26, name: 'SUB_MB_LOGON_USERINFO2', context: '100', purpose: 'Client Request for full and up-to-date user information (like current scores, balances, and feature status flags).' },
  { id: 27, name: 'SUB_GET_HAPPY_WEEK', context: '100', purpose: 'Client request for the Weekly Prize.' },
  { id: 29, name: 'SUB_GET_FUDAI', context: '100', purpose: 'Client request for the Fudai (Daily Gift).' },
  { id: 105, name: 'SUB_GR_GAME_PINGRESULT', context: '1', purpose: 'Server reply to a client ping/keep-alive request.' },
  { id: 116, name: 'SUB_MB_LOGON_RESULT', context: '100', purpose: 'Server reply confirming successful login/connection and providing session token/initial status.' },
  { id: 120, name: 'SUB_MB_GETJPSCORE_RESULT', context: '100', purpose: 'Server Reply providing the current Jackpot totals (grand, major, mini, minor).' },
  { id: 122, name: 'SUB_MB_GETGAMESERVER_RESULT', context: '100', purpose: 'Server reply containing the list of available game servers.' },
  { id: 131, name: 'SUB_MB_LOGON_CHOUJIANG_RESULT', context: '100', purpose: 'Server reply containing the Daily Prize result (including winning score and index).' },
  { id: 142, name: 'SUB_MB_LOGON_USERINFO_REP2', context: '100', purpose: 'Target: Server reply containing comprehensive user info update (score/credit, dynamic pass token, feature flags).' },
];

export const SERVER_ENDPOINTS: ServerEndpoint[] = [
  { name: 'Login WebSocket', address: 'ws://play.firekirin.in', port: 8000, protocol: 'wl', purpose: 'Initial login and authentication WebSocket connection.' },
  { name: 'Game WebSocket', address: 'ws://54.244.43.127', port: 2062, protocol: 'wl', purpose: 'Game-specific WebSocket connections (address/port vary by GID).' },
  { name: 'Config HTTP Endpoint', address: 'http://play.firekirin.in/web_mobile/plat/config/hall/firekirin_pc/config.json', protocol: 'HTTP', purpose: 'Fetches static game configuration.' },
  { name: 'Message HTTP Endpoint', address: 'http://play.firekirin.in/web_mobile/plat/config/hall/firekirin_pc/msg.json', protocol: 'HTTP', purpose: 'Fetches dynamic status messages and announcements.' },
];

export const MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    name: 'Client Login Request (100/6)',
    description: 'Initial login request from client to server.',
    mainID: 100,
    subID: 6,
    fields: [
      { key: 'account', label: 'Account', type: 'text', required: true, placeholder: 'rogerr' },
      { key: 'password', label: 'Password (MD5 Hash)', type: 'text', required: true, placeholder: '1cd8e7658bb6db26fed1ce17940b7dbd' },
      { key: 'version', label: 'Version', type: 'text', defaultValue: '2.0.1', required: true, placeholder: '2.0.1' },
    ],
  },
  {
    name: 'Client Jackpot Spin Request (100/16)',
    description: 'Client requests to spin the daily prize wheel.',
    mainID: 100,
    subID: 16,
    fields: [
      { key: 'userid', label: 'User ID', type: 'number', required: true, placeholder: '7475710' },
      { key: 'dynamicpass', label: 'Dynamic Pass (Token)', type: 'text', required: true, placeholder: '85A0B311EB8B420EB42F41D39D4AA1F8' },
    ],
  },
  {
    name: 'Server Jackpot Spin Result (100/131)',
    description: 'Forged server reply for a spin win, directly updating client score and triggering animation.',
    mainID: 100,
    subID: 131,
    fields: [
      { key: 'result', label: 'Result (0 for success)', type: 'number', defaultValue: 0, required: true },
      { key: 'lotteryscore', label: 'Lottery Score (Raw)', type: 'number', required: true, defaultValue: 500, hint: 'e.g., 500 for $5.00' },
      { key: 'score', label: 'New Total Score (Raw)', type: 'number', required: true, defaultValue: 500, hint: 'e.g., 500 for $5.00' },
      { key: 'lotteryindex', label: 'Lottery Index (0-19)', type: 'number', required: true, defaultValue: 19, hint: 'e.g., 19 for $5.00 slot' },
    ],
  },
  {
    name: 'Server User Info Update (100/142)',
    description: 'Forged server reply to update user balance, session token, and feature flags. Key exploit target.',
    mainID: 100,
    subID: 142,
    fields: [
      { key: 'result', label: 'Result (0 for success)', type: 'number', defaultValue: 0, required: true },
      { key: 'dynamicpass', label: 'Dynamic Pass (Token)', type: 'text', required: true, placeholder: '85A0B311EB8B420EB42F41D39D4AA1F8', hint: 'Inject to hijack sessions' },
      { key: 'score', label: 'Current Score (Raw)', type: 'number', required: true, defaultValue: 53530, hint: 'e.g., 53530 for $535.30' },
      { key: 'winscore', label: 'Win Score (Raw)', type: 'number', required: true, defaultValue: 53530, hint: 'Triggers win animation' },
      { key: 'jptype', label: 'Jackpot Type (Optional)', type: 'number', defaultValue: 1, hint: 'e.g., 1 for Major Jackpot animation' },
      { key: 'blottery', label: 'Daily Prize Available (0/1)', type: 'number', defaultValue: 1, hint: 'Set to 1 to bypass cooldown' },
      { key: 'blotterycashback', label: 'Cashback Available (0/1)', type: 'number', defaultValue: 1, hint: 'Set to 1 to bypass cooldown' },
      { key: 'blotteryfudai', label: 'Fudai Available (0/1)', type: 'number', defaultValue: 1, hint: 'Set to 1 to bypass cooldown' },
      { key: 'blotteryhappyweek', label: 'Weekly Prize Available (0/1)', type: 'number', defaultValue: 0, hint: 'Set to 1 to bypass cooldown' },
      { key: 'refreshtime', label: 'Refresh Time', type: 'text', defaultValue: '21:10:43', hint: 'Controls cooldown display' },
    ],
  },
  {
    name: 'Server Jackpot Update (100/120)',
    description: 'Forged server reply to update displayed jackpot totals.',
    mainID: 100,
    subID: 120,
    fields: [
      { key: 'grand', label: 'Grand Jackpot', type: 'number', required: true, defaultValue: 99999999 },
      { key: 'major', label: 'Major Jackpot', type: 'number', required: true, defaultValue: 99999999 },
      { key: 'minor', label: 'Minor Jackpot', type: 'number', required: true, defaultValue: 99999999 },
      { key: 'mini', label: 'Mini Jackpot', type: 'number', required: true, defaultValue: 99999999 },
    ],
  },
];