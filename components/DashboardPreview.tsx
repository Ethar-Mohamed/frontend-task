export default function DashboardPreview() {
  return (
    <section className="container mx-auto px-4 mb-20">
      <div className="relative max-w-7xl mx-auto">
        <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
          {/* Top bar */}
          <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>

          {/* Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 h-auto lg:h-[600px] text-gray-200 text-sm">
            {/* Sidebar */}
            <div className="bg-gray-900 p-4 border-b md:border-r border-gray-700 col-span-1 md:col-span-2 lg:col-span-2">
              <h1 className="text-lg font-semibold mb-6">Acme</h1>
              <ul className="space-y-2">
                <li className="hover:text-white cursor-pointer">📥 Inbox</li>
                <li className="hover:text-white cursor-pointer">📊 Analytics</li>
                <li className="hover:text-white cursor-pointer">📂 Collections</li>
                <li className="hover:text-white cursor-pointer">🔌 Integrations</li>
                <li className="hover:text-white cursor-pointer">📑 Templates</li>
                <li className="hover:text-white cursor-pointer">⚙️ Settings</li>
              </ul>

              <div className="mt-6">
                <h2 className="text-xs uppercase text-gray-400 mb-2">Apps</h2>
                <ul className="space-y-2">
                  <li className="hover:text-white cursor-pointer">🤖 Statsbot</li>
                  <li className="hover:text-white cursor-pointer">👑 Chief</li>
                  <li className="hover:text-white cursor-pointer">📘 Docs</li>
                  <li className="hover:text-white cursor-pointer">💰 Accounting</li>
                </ul>
              </div>
            </div>

            {/* Main content */}
            <div className="bg-gray-900 p-6 space-y-6 overflow-y-auto col-span-1 md:col-span-2 lg:col-span-7">
              {/* Inputs */}
              <div className="bg-gray-800 rounded p-4 space-y-3">
                <h2 className="text-sm font-semibold">Inputs</h2>
                <div>
                  <label className="block text-xs mb-1">User Name</label>
                  <input
                    type="text"
                    placeholder="user_name"
                    className="w-full bg-gray-700 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Profile</label>
                  <textarea
                    placeholder="profile"
                    className="w-full bg-gray-700 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button className="bg-gray-700 px-3 py-1 rounded">Run</button>
                  <button className="bg-gray-700 px-3 py-1 rounded">
                    Clear & Run
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-gray-800 rounded p-4 space-y-3">
                <h2 className="text-sm font-semibold">Actions</h2>
                <div className="bg-gray-700 rounded p-2">📂 Get Context From Website</div>
                <div className="bg-gray-700 rounded p-2">💾 Save</div>
                <div className="bg-gray-700 rounded p-2">⚡ Generate Response</div>
              </div>
            </div>

            {/* Right panel */}
            <div className="bg-gray-900 p-4 space-y-6 border-t md:border-l border-gray-700 col-span-1 md:col-span-2 lg:col-span-3">
              {/* Generate Response */}
              <div className="bg-gray-800 rounded p-4 space-y-2">
                <h2 className="text-sm font-semibold">Generate Response</h2>
                <input
                  type="text"
                  placeholder="Slug"
                  className="w-full bg-gray-700 rounded px-2 py-1"
                />
                <input
                  type="text"
                  placeholder="Message"
                  className="w-full bg-gray-700 rounded px-2 py-1"
                />
              </div>

              {/* Conditions */}
              <div className="bg-gray-800 rounded p-4 space-y-2">
                <h2 className="text-sm font-semibold">Conditions</h2>
                <div className="bg-gray-700 rounded p-2 text-xs">
                  If (input) is True
                </div>
              </div>

              {/* Configuration */}
              <div className="bg-gray-800 rounded p-4 space-y-2">
                <h2 className="text-sm font-semibold">Configuration</h2>
                <select className="w-full bg-gray-700 rounded px-2 py-1">
                  <option>GPT-4-turbo</option>
                  <option>GPT-3.5-turbo</option>
                </select>
                <div className="flex items-center justify-between">
                  <span>Temperature</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Max Tokens</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Response Type</span>
                  <select className="bg-gray-700 rounded px-2 py-1">
                    <option>Text</option>
                    <option>JSON</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
