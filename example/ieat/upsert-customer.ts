/**
 * ตัวอย่าง register customer profile ใน ConnectX
 * ปรับ User type ให้ตรงกับ project ของตัวเอง
 */

interface User {
  id: string
  firstName?: string
  lastName?: string
  email?: string
  displayName?: string
}

export async function upsertLiveChatCustomer(user: User, orgId: string, channelId: string) {
  try {
    await fetch(
      'https://tracking.connect-x.tech/connectx/api/webtracking/dropformLiveChatUpsertCustomer',
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          externalId: 'cx_liveChatId',
          channelId,
          dropFormCustomer: {
            cx_liveChatId: user.id,
            cx_firstName: user.firstName ?? '',
            cx_lastName: user.lastName ?? '',
            cx_email: user.email ?? '',
            cx_Name: user.displayName ?? `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim(),
            cx_customerType: 'Customer',
          },
          organizeId: orgId,
        }),
      },
    )
  } catch (err) {
    console.error('[ConnectXChat] upsertCustomer failed:', err)
  }
}
