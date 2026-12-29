-- Tiny UI helpers so the HUD code stays readable.
local TweenService = game:GetService("TweenService")

local UI = {}

UI.FONT = Enum.Font.FredokaOne
UI.FONT_BODY = Enum.Font.GothamBold
UI.DARK = Color3.fromRGB(22, 18, 32)
UI.GOLD = Color3.fromRGB(255, 215, 60)

function UI.new(className: string, props: { [string]: any }, parent: Instance?): any
	local inst = Instance.new(className)
	for k, v in props do
		if k ~= "Children" then
			(inst :: any)[k] = v
		end
	end
	if props.Children then
		for _, child in props.Children do
			child.Parent = inst
		end
	end
	inst.Parent = parent
	return inst
end

function UI.corner(radius: number?): UICorner
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, radius or 12)
	return c
end

function UI.stroke(color: Color3?, thickness: number?): UIStroke
	local s = Instance.new("UIStroke")
	s.Color = color or Color3.new(0, 0, 0)
	s.Thickness = thickness or 3
	s.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	return s
end

function UI.textStroke(thickness: number?): UIStroke
	local s = Instance.new("UIStroke")
	s.Color = Color3.new(0, 0, 0)
	s.Thickness = thickness or 3
	s.ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual
	return s
end

function UI.label(props: { [string]: any }, parent: Instance?): TextLabel
	props.BackgroundTransparency = props.BackgroundTransparency or 1
	props.Font = props.Font or UI.FONT
	props.TextScaled = if props.TextScaled == nil then true else props.TextScaled
	props.TextColor3 = props.TextColor3 or Color3.new(1, 1, 1)
	props.Children = props.Children or { UI.textStroke(2) }
	return UI.new("TextLabel", props, parent)
end

function UI.button(props: { [string]: any }, parent: Instance?): TextButton
	props.Font = props.Font or UI.FONT
	props.TextScaled = if props.TextScaled == nil then true else props.TextScaled
	props.TextColor3 = props.TextColor3 or Color3.new(1, 1, 1)
	props.AutoButtonColor = true
	props.Children = props.Children or { UI.corner(10), UI.stroke(Color3.new(0, 0, 0), 3), UI.textStroke(2) }
	local b = UI.new("TextButton", props, parent)
	local scale = UI.new("UIScale", { Scale = 1 }, b)
	b.MouseEnter:Connect(function()
		UI.tween(scale, 0.1, { Scale = 1.06 })
	end)
	b.MouseLeave:Connect(function()
		UI.tween(scale, 0.1, { Scale = 1 })
	end)
	return b
end

function UI.tween(inst: Instance, time: number, goal: { [string]: any }, style: Enum.EasingStyle?, dir: Enum.EasingDirection?)
	local t = TweenService:Create(inst, TweenInfo.new(time, style or Enum.EasingStyle.Quad, dir or Enum.EasingDirection.Out), goal)
	t:Play()
	return t
end

-- Pop: scale up past 1 then settle. Needs a UIScale child.
function UI.pop(inst: Instance, from: number?)
	local scale = inst:FindFirstChildOfClass("UIScale") or UI.new("UIScale", {}, inst)
	scale.Scale = from or 1.35
	UI.tween(scale, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
end

return UI
