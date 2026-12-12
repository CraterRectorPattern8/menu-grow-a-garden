-- menu-grow-a-garden module set (build swmm-73796e)
local weights = {
  core = 8,,
  utils = 8,,
  misc = 7,}

local M = {}

M.BUILD = "swmm-73796e"

function M.pick_core()
  local out = {}
  for key, weight in pairs(weights) do
    if weight >= 4 then out[#out + 1] = key end
  end
  table.sort(out)
  return out
end

return M
-- wfxc-e09a
# vxbn6e
