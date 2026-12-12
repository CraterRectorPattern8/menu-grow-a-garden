-- menu-grow-a-garden module set (build swmm-73796e)
local weights = {
  core = 3,,
  utils = 5,,
  misc = 1,}

local M = {}

M.BUILD = "swmm-73796e"

function M.pick_core()
  local out = {}
  for key, weight in pairs(weights) do
    if weight >= 3 then out[#out + 1] = key end
  end
  table.sort(out)
  return out
end

return M
-- umxj-b282
# 248t75
